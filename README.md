# Concept Studio

한국 인물의 SNS용 이미지 생성을 위한 데스크톱 전용 프론트엔드 애플리케이션입니다.

## 📋 프로젝트 개요

Concept Studio는 사용자가 업로드한 인풋 이미지와 선택한 참조 이미지(Concept)를 조합하여 새로운 결과 이미지를 생성할 수 있는 이미지 처리 애플리케이션입니다. 특히 한국 인물의 다양한 SNS 스타일(K-pop 아이돌, 배우, 인플루언서 등)을 적용할 수 있도록 설계되었습니다.

### 주요 기능
- 드래그 앤 드롭 이미지 업로드
- 한국 인물 SNS 스타일 참조 이미지 선택
- 실시간 이미지 미리보기
- 결과 이미지 생성 및 다운로드

## 🛠 기술 스택

### 프레임워크 & 라이브러리
- **React 18** - 사용자 인터페이스 구축
- **TypeScript** - 타입 안정성 및 개발 생산성
- **Vite** - 빠른 개발 서버 및 빌드 도구
- **Tailwind CSS** - 유틸리티 기반 CSS 프레임워크

### UI & UX 라이브러리
- **@heroicons/react** - 아이콘 컴포넌트
- **react-dropzone** - 파일 드래그 앤 드롭 기능
- **framer-motion** - 애니메이션 및 인터랙션

### 개발 도구
- **ESLint** - 코드 품질 관리
- **PostCSS** - CSS 후처리
- **TypeScript ESLint** - TypeScript 린팅

## 📁 프로젝트 구조

```
Concept_Studio_Trae/
├── public/                    # 정적 파일
│   └── favicon.svg
├── src/                       # 소스 코드
│   ├── components/            # React 컴포넌트
│   │   ├── Navigation.tsx     # 네비게이션 바
│   │   ├── HeroSection.tsx    # 헤로 섹션
│   │   ├── ImageUploadSection.tsx    # 이미지 업로드
│   │   ├── ReferenceImageSelector.tsx # 참조 이미지 선택기
│   │   ├── ResultPreviewSection.tsx  # 결과 미리보기
│   │   └── Empty.tsx          # 빈 상태 컴포넌트
│   ├── pages/                 # 페이지 컴포넌트
│   │   └── Home.tsx           # 메인 페이지
│   ├── hooks/                 # 커스텀 훅
│   │   └── useTheme.ts        # 테마 관리 훅
│   ├── lib/                   # 유틸리티 함수
│   │   └── utils.ts           # 공통 유틸리티
│   ├── assets/                # 정적 자산
│   ├── App.tsx                # 메인 앱 컴포넌트
│   ├── main.tsx               # 앱 진입점
│   ├── index.css              # 글로벌 스타일
│   └── vite-env.d.ts          # Vite 타입 정의
├── .trae/                     # 프로젝트 문서
│   └── documents/
│       ├── concept_studio_prd.md
│       └── concept_studio_technical_architecture.md
├── package.json               # 프로젝트 의존성
├── vite.config.ts             # Vite 설정
├── tailwind.config.js         # Tailwind CSS 설정
├── tsconfig.json              # TypeScript 설정
└── README.md                  # 프로젝트 문서
```

## 🧩 주요 컴포넌트

### Navigation.tsx
- 애플리케이션 상단 네비게이션 바
- 로고, 설정, 도움말 메뉴 제공
- 고정 위치로 스크롤 시에도 항상 표시

### HeroSection.tsx
- 애플리케이션 소개 및 환영 메시지
- 그라데이션 배경과 시각적 임팩트
- 사용자 가이드 및 시작하기 버튼

### ImageUploadSection.tsx
- 드래그 앤 드롭 파일 업로드 기능
- 이미지 미리보기 및 삭제 기능
- 지원 파일 형식: JPG, PNG, WebP
- 최대 파일 크기: 10MB

### ReferenceImageSelector.tsx
- 한국 인물 SNS 스타일 참조 이미지 갤러리
- 카테고리별 필터링 (K-pop, 배우, 인플루언서 등)
- 다중 선택 지원 (최소 1개 필수)
- 선택된 이미지 하이라이트 표시

### ResultPreviewSection.tsx
- 이미지 생성 실행 버튼
- 처리 진행률 표시
- 결과 이미지 미리보기
- 다운로드 및 새 작업 시작 기능

## 🚀 개발 환경 설정

### 필수 요구사항
- Node.js 18.0.0 이상
- npm 또는 yarn 패키지 매니저

### 설치 및 실행

1. **저장소 클론**
   ```bash
   git clone <repository-url>
   cd Concept_Studio_Trae
   ```

2. **의존성 설치**
   ```bash
   npm install
   ```

3. **개발 서버 실행**
   ```bash
   npm run dev
   ```
   
   개발 서버가 `http://localhost:5173`에서 실행됩니다.

4. **빌드**
   ```bash
   npm run build
   ```
   
   빌드된 파일은 `dist/` 디렉토리에 생성됩니다.

5. **빌드 미리보기**
   ```bash
   npm run preview
   ```

6. **린팅**
   ```bash
   npm run lint
   ```

## 🎨 디자인 시스템

### 색상 팔레트
- **Primary**: #2563EB (파란색)
- **Secondary**: #F8FAFC (연한 회색)
- **Success**: #10B981 (녹색)
- **Warning**: #F59E0B (주황색)
- **Error**: #EF4444 (빨간색)

### 타이포그래피
- **폰트**: Pretendard, system-ui, sans-serif
- **제목**: 24px, 20px, 18px
- **본문**: 16px, 14px
- **캡션**: 12px

### 레이아웃
- **최대 너비**: 1280px (데스크톱 최적화)
- **그리드**: 12컬럼 시스템
- **간격**: 4px 단위 (Tailwind spacing)

## 🔧 주요 설정 파일

### vite.config.ts
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: true
  }
})
```

### tailwind.config.js
```javascript
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Pretendard', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
}
```

## 📱 브라우저 지원

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 기여 가이드

1. 이슈 생성 또는 기존 이슈 확인
2. 기능 브랜치 생성 (`git checkout -b feature/amazing-feature`)
3. 변경사항 커밋 (`git commit -m 'Add amazing feature'`)
4. 브랜치 푸시 (`git push origin feature/amazing-feature`)
5. Pull Request 생성

## 📄 라이선스

MIT License

## 📞 문의

프로젝트 관련 문의사항이 있으시면 이슈를 생성해 주세요.
