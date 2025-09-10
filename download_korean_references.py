import requests
import os
from urllib.parse import unquote
import time

def download_images_from_file():
    # reference.html 파일 읽기
    file_path = '/Users/deformatic/Downloads/Concept_Studio_Trae/public/images/references/reference.html'
    download_dir = '/Users/deformatic/Downloads/Concept_Studio_Trae/public/images/references/'
    
    # 파일에서 URL 추출
    with open(file_path, 'r', encoding='utf-8') as file:
        content = file.read()
        urls = [line.strip() for line in content.split('\n') if line.strip() and line.strip().startswith('https://')]
    
    print(f"Found {len(urls)} image URLs")
    
    # 각 URL에서 이미지 다운로드
    for i, url in enumerate(urls, 1):
        try:
            print(f"Downloading image {i}/{len(urls)}...")
            
            # API 요청
            response = requests.get(url, timeout=30)
            response.raise_for_status()
            
            # 파일명 생성 (프롬프트 기반)
            prompt = unquote(url.split('prompt=')[1].split('&')[0])
            safe_filename = ''.join(c for c in prompt[:50] if c.isalnum() or c in (' ', '-', '_')).rstrip()
            filename = f"korean_ref_{i:02d}_{safe_filename}.jpg"
            
            # 파일 저장
            file_path = os.path.join(download_dir, filename)
            with open(file_path, 'wb') as img_file:
                img_file.write(response.content)
            
            print(f"✓ Saved: {filename}")
            time.sleep(1)  # API 요청 간격 조절
            
        except Exception as e:
            print(f"✗ Failed to download image {i}: {str(e)}")
    
    print(f"\nDownload completed! Check: {download_dir}")

if __name__ == "__main__":
    download_images_from_file()