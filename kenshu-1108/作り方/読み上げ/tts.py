# Gemini の音声合成で、日本語の文を読み上げた wav を作る
import base64, json, sys, urllib.request, wave
def tts(text, out, voice='Kore', model='gemini-2.5-flash-preview-tts'):
    body = {"contents": [{"parts": [{"text": "落ち着いた、聞き取りやすいナレーションの声で読んでください：" + text}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
    req = urllib.request.Request(f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent',
        data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': 'dummy'})
    r = json.load(urllib.request.urlopen(req, timeout=120))
    pcm = base64.b64decode(r['candidates'][0]['content']['parts'][0]['inlineData']['data'])
    w = wave.open(out, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm); w.close()
    return len(pcm) / 48000
if __name__ == '__main__':
    print(round(tts(sys.argv[1], sys.argv[2]), 2), '秒')
