# Transcribe an audio file locally with the Parakeet model (sherpa-onnx).
# Usage: python transcribe.py <model_folder> <audio.wav>
# Prints the text in 20-second chunks.
import sys, sherpa_onnx, soundfile as sf
d = sys.argv[1]
r = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=f"{d}/encoder.int8.onnx", decoder=f"{d}/decoder.int8.onnx", joiner=f"{d}/joiner.int8.onnx", tokens=f"{d}/tokens.txt", model_type="nemo_transducer", num_threads=4)
a, sr = sf.read(sys.argv[2], dtype="float32")
step = 20*sr
for i in range(0, len(a), step):
    s = r.create_stream(); s.accept_waveform(sr, a[i:i+step]); r.decode_stream(s)
    print(f"[{i//sr}s] {s.result.text.strip()}")
