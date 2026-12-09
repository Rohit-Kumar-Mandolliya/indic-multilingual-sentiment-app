"""
model/predictor.py  --  Vercel version (API-based)
-------------------------------------------------
Replaces the local torch version. Same function, same return shape,
so app.py does not change at all:

    predict_sentiment(text, language) -> {
        "prediction": "Positive" | "Negative",
        "confidence": float,
        "probabilities": {"Negative": float, "Positive": float},
    }

Instead of loading the 100+ MB model locally, it calls the model that is
hosted on Hugging Face (kumar2708rohit/indic-sentiment-model) through the
free Inference API. Needs one env var on Vercel: HF_TOKEN (a free Read
token from Hugging Face -> Settings -> Access Tokens).

Label mapping: the label names come from the model's own config.json on
the Hub (read at runtime, no token needed - the repo is public). If that
read fails, it falls back to the mapping from the original local code:
index 0 -> Negative, index 1 -> Positive.
"""

import os
import time

import requests

MODEL_ID = "kumar2708rohit/indic-sentiment-model"
API_URL = "https://router.huggingface.co/hf-inference/models/" + MODEL_ID
CONFIG_URL = "https://huggingface.co/" + MODEL_ID + "/raw/main/config.json"

_LABEL_MAP = None  # cached {api_label: "Negative"/"Positive"}


def _load_label_map():
    """Build {label returned by the API: Negative/Positive} from config.json.

    config.json's id2label is usually {"0": "LABEL_0", "1": "LABEL_1"} or
    {"0": "Negative", "1": "Positive"}. Either way the index decides:
    0 -> Negative, 1 -> Positive (same as the original local predictor).
    """
    global _LABEL_MAP
    if _LABEL_MAP is not None:
        return _LABEL_MAP

    mapping = {"LABEL_0": "Negative", "LABEL_1": "Positive",
               "0": "Negative", "1": "Positive"}
    try:
        resp = requests.get(CONFIG_URL, timeout=10)
        if resp.status_code == 200:
            id2label = resp.json().get("id2label", {})
            for idx, name in id2label.items():
                if name in ("Negative", "Positive"):
                    mapping[name] = name
                    mapping["LABEL_" + str(idx)] = name
                else:  # e.g. "LABEL_0" -> fall back to index mapping
                    mapping[name] = "Negative" if str(idx) == "0" else "Positive"
    except Exception:
        pass  # fall back to the default mapping above

    _LABEL_MAP = mapping
    return mapping


def predict_sentiment(text, language=None):
    """
    Predict sentiment using the trained IndicBERT model on Hugging Face.
    `language` is accepted for compatibility with app.py and ignored:
    the model itself is multilingual.
    """
    token = os.environ.get("HF_TOKEN", "").strip()
    if not token:
        raise RuntimeError(
            "HF_TOKEN is not set. Add it as an environment variable on Vercel "
            "(Hugging Face -> Settings -> Access Tokens -> Create a Read token)."
        )

    headers = {
        "Authorization": "Bearer " + token,
        "Content-Type": "application/json",
    }

    last_error = None
    # The model may be cold on the free tier: HF answers 503 while it loads.
    # Retry a few times before giving up.
    for attempt in range(4):
        try:
            resp = requests.post(
                API_URL,
                headers=headers,
                json={"inputs": text},
                timeout=30,
            )
        except requests.RequestException as exc:
            last_error = exc
            time.sleep(5)
            continue

        if resp.status_code == 503:
            last_error = RuntimeError(
                "Model is still loading on Hugging Face, try again in a few seconds."
            )
            time.sleep(10)
            continue

        if resp.status_code != 200:
            raise RuntimeError(
                "Hugging Face API error (%s): %s"
                % (resp.status_code, resp.text[:200])
            )

        data = resp.json()
        # API returns [{"label": "LABEL_1", "score": 0.98}, ...]
        if isinstance(data, dict) and "error" in data:
            raise RuntimeError("Hugging Face API error: %s" % data["error"])

        label_map = _load_label_map()
        probs = {"Negative": 0.0, "Positive": 0.0}
        best_label, best_score = None, -1.0
        for item in data:
            name = label_map.get(item.get("label"), item.get("label"))
            if name not in probs:
                continue
            probs[name] = float(item.get("score", 0.0))
            if probs[name] > best_score:
                best_label, best_score = name, probs[name]

        if best_label is None:
            raise RuntimeError("Unexpected API response: %s" % (data,))

        return {
            "prediction": best_label,
            "confidence": float(best_score),
            "probabilities": probs,
        }

    raise RuntimeError("Prediction failed: %s" % (last_error,))
