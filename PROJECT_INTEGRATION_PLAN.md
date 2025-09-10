# Concept Studio 프로젝트 통합 계획

## 1. 프로젝트 분석 결과

### 1.1 프론트엔드 프로젝트 (Concept_Studio_Trae)

**기술 스택:**
- React 18.3.1 + TypeScript
- Vite 6.3.5 (빌드 도구)
- Tailwind CSS 3.4.17 (스타일링)
- React Router DOM 7.3.0 (라우팅)
- Zustand 5.0.3 (상태 관리)
- React Dropzone 14.2.3 (파일 업로드)
- Framer Motion 11.0.0 (애니메이션)
- Lucide React + Heroicons (아이콘)

**주요 컴포넌트:**
- `Navigation`: 네비게이션 바
- `HeroSection`: 메인 히어로 섹션
- `ImageUploadSection`: 이미지 업로드 기능
- `ReferenceImageSelector`: 참조 이미지 선택
- `ResultPreviewSection`: 결과 미리보기

**특징:**
- 모던한 React 아키텍처
- 컴포넌트 기반 설계
- TypeScript 완전 지원
- Tailwind CSS 기반 반응형 디자인

### 1.2 백엔드 프로젝트 (Concept-Studio-with-Nano-Banana)

**기술 스택:**
- Vanilla TypeScript
- Vite 6.2.0 (빌드 도구)
- Google GenAI SDK (Gemini API)
- 순수 HTML/CSS/JavaScript

**주요 기능:**
- 이미지 업로드 (드래그 앤 드롭)
- 참조 이미지 선택
- Gemini API를 통한 이미지 생성
- 실시간 로딩 상태 관리

**특징:**
- 단순한 DOM 조작 기반
- 직접적인 API 통합
- 다크 테마 CSS 변수 시스템

## 2. 공통 요소 및 충돌 분석

### 2.1 공통 기능
- ✅ 이미지 업로드 (드래그 앤 드롭)
- ✅ 참조 이미지 선택
- ✅ 결과 이미지 생성 및 표시
- ✅ 로딩 상태 관리
- ✅ 반응형 레이아웃

### 2.2 주요 충돌 요소

**스타일링 시스템:**
- 프론트엔드: Tailwind CSS (유틸리티 기반)
- 백엔드: CSS 변수 + 커스텀 CSS (컴포넌트 기반)
- **해결방안**: Tailwind CSS로 통합, 다크 테마는 Tailwind의 다크 모드 활용

**상태 관리:**
- 프론트엔드: React 상태 + Zustand
- 백엔드: 전역 변수
- **해결방안**: React 상태 관리로 통합

**API 통합:**
- 백엔드: 직접 Gemini API 호출
- 프론트엔드: 시뮬레이션된 API 호출
- **해결방안**: 백엔드 로직을 React 서비스 레이어로 이전

**빌드 설정:**
- 프론트엔드: 복잡한 Vite 설정 (React, TypeScript, Tailwind)
- 백엔드: 단순한 Vite 설정 (환경변수 처리)
- **해결방안**: 프론트엔드 설정을 기반으로 환경변수 처리 추가

## 3. 통합 파일 구조 설계

```
Concept_Studio_Integrated/
├── .env.example                 # 환경변수 템플릿
├── .env.local                   # 로컬 환경변수 (gitignore)
├── .gitignore
├── README.md
├── package.json                 # 통합된 의존성
├── tsconfig.json
├── vite.config.ts              # 통합된 Vite 설정
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── index.html
├── public/
│   └── favicon.svg
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── vite-env.d.ts
│   ├── components/
│   │   ├── ui/                  # 재사용 가능한 UI 컴포넌트
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── LoadingSpinner.tsx
│   │   │   └── ImagePreview.tsx
│   │   ├── Navigation.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ImageUploadSection.tsx
│   │   ├── ReferenceImageSelector.tsx
│   │   └── ResultPreviewSection.tsx
│   ├── services/
│   │   ├── geminiApi.ts         # Gemini API 통합
│   │   ├── imageProcessing.ts   # 이미지 처리 유틸리티
│   │   └── types.ts             # API 타입 정의
│   ├── hooks/
│   │   ├── useTheme.ts
│   │   ├── useImageUpload.ts    # 이미지 업로드 로직
│   │   ├── useImageGeneration.ts # 이미지 생성 로직
│   │   └── useLocalStorage.ts   # 로컬 스토리지 관리
│   ├── stores/
│   │   ├── imageStore.ts        # 이미지 상태 관리
│   │   └── uiStore.ts           # UI 상태 관리
│   ├── lib/
│   │   ├── utils.ts
│   │   └── constants.ts         # 상수 정의
│   ├── types/
│   │   ├── api.ts               # API 관련 타입
│   │   ├── image.ts             # 이미지 관련 타입
│   │   └── ui.ts                # UI 관련 타입
│   └── pages/
│       ├── Home.tsx
│       └── About.tsx            # 추가 페이지
└── .trae/
    └── documents/
        ├── concept_studio_prd.md
        ├── concept_studio_technical_architecture.md
        └── integration_plan.md
```

## 4. 의존성 관리 전략

### 4.1 통합 package.json 구성

**유지할 의존성 (프론트엔드 기반):**
- React 생태계: react, react-dom, react-router-dom
- 빌드 도구: vite, typescript
- 스타일링: tailwindcss, postcss, autoprefixer
- 상태 관리: zustand
- UI 라이브러리: react-dropzone, framer-motion
- 아이콘: @heroicons/react, lucide-react
- 유틸리티: clsx, tailwind-merge

**추가할 의존성 (백엔드에서):**
- AI/ML: @google/genai

**제거할 의존성:**
- 중복된 개발 도구들

### 4.2 버전 호환성 확인
- Vite: 6.3.5 (프론트엔드) vs 6.2.0 (백엔드) → 6.3.5로 통합
- TypeScript: 5.8.3 (프론트엔드) vs 5.8.2 (백엔드) → 5.8.3으로 통합
- @types/node: 22.15.30 (프론트엔드) vs 22.14.0 (백엔드) → 22.15.30으로 통합

## 5. 빌드 시스템 통합 방법

### 5.1 Vite 설정 통합

```typescript
// vite.config.ts
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from "vite-tsconfig-paths"
import { traeBadgePlugin } from 'vite-plugin-trae-solo-badge'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  
  return {
    build: {
      sourcemap: 'hidden',
    },
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    plugins: [
      react({
        babel: {
          plugins: ['react-dev-locator'],
        },
      }),
      traeBadgePlugin({
        variant: 'dark',
        position: 'bottom-right',
        prodOnly: true,
        clickable: true,
        clickUrl: 'https://www.trae.ai/solo?showJoin=1',
        autoTheme: true,
        autoThemeTarget: '#root'
      }),
      tsconfigPaths()
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      }
    }
  }
})
```

### 5.2 환경변수 관리

```bash
# .env.example
GEMINI_API_KEY=your_gemini_api_key_here
```

## 6. API 통합 및 백엔드 로직 React 컴포넌트화

### 6.1 Gemini API 서비스 레이어

```typescript
// src/services/geminiApi.ts
import { GoogleGenAI, Modality } from '@google/genai'

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY
})

export interface GenerateImageRequest {
  inputImage: { mimeType: string; data: string }
  referenceImage: { mimeType: string; data: string }
  promptAddition?: string
}

export interface GenerateImageResponse {
  imageUrl: string
  description?: string
}

export async function generateImage(
  request: GenerateImageRequest
): Promise<GenerateImageResponse> {
  // 백엔드 로직을 React 서비스로 이전
}
```

### 6.2 커스텀 훅으로 상태 관리

```typescript
// src/hooks/useImageGeneration.ts
export function useImageGeneration() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState<GenerateImageResponse | null>(null)
  
  const generateImage = async (request: GenerateImageRequest) => {
    // 생성 로직
  }
  
  return { isGenerating, progress, result, generateImage }
}
```

## 7. 테스트 계획

### 7.1 단위 테스트
- **도구**: Vitest + React Testing Library
- **대상**: 개별 컴포넌트, 유틸리티 함수, API 서비스
- **커버리지**: 최소 80%

### 7.2 통합 테스트
- **대상**: 컴포넌트 간 상호작용, API 통합
- **시나리오**: 이미지 업로드 → 참조 선택 → 생성 → 결과 표시

### 7.3 E2E 테스트
- **도구**: Playwright
- **시나리오**: 전체 사용자 플로우

### 7.4 성능 테스트
- **대상**: 이미지 처리 성능, API 응답 시간
- **도구**: Lighthouse, Web Vitals

## 8. 단계별 구현 로드맵

### Phase 1: 기반 구조 통합 (1-2일)
1. ✅ 프로젝트 분석 완료
2. 🔄 통합 프로젝트 구조 생성
3. 🔄 package.json 통합
4. 🔄 Vite 설정 통합
5. 🔄 TypeScript 설정 조정

### Phase 2: 컴포넌트 통합 (2-3일)
1. 백엔드 로직을 React 서비스로 이전
2. 기존 컴포넌트 리팩토링
3. 공통 UI 컴포넌트 생성
4. 상태 관리 통합

### Phase 3: 기능 통합 (2-3일)
1. Gemini API 통합
2. 이미지 업로드 기능 통합
3. 참조 이미지 선택 통합
4. 결과 생성 및 표시 통합

### Phase 4: 스타일링 및 UX (1-2일)
1. Tailwind CSS로 스타일 통합
2. 다크/라이트 테마 구현
3. 반응형 디자인 최적화
4. 애니메이션 및 트랜지션 추가

### Phase 5: 테스트 및 최적화 (1-2일)
1. 단위 테스트 작성
2. 통합 테스트 구현
3. 성능 최적화
4. 문서화 완료

### Phase 6: 배포 준비 (1일)
1. 빌드 최적화
2. 환경변수 설정
3. 배포 스크립트 작성
4. 최종 테스트

## 9. 위험 요소 및 대응 방안

### 9.1 기술적 위험
- **API 키 보안**: 환경변수 + 서버사이드 프록시 고려
- **이미지 처리 성능**: 웹 워커 활용 검토
- **브라우저 호환성**: 폴리필 및 트랜스파일링

### 9.2 일정 위험
- **복잡성 증가**: 단계별 점진적 통합
- **테스트 시간 부족**: 핵심 기능 우선 테스트

### 9.3 품질 위험
- **기능 손실**: 기존 기능 매트릭스 작성 및 검증
- **성능 저하**: 성능 벤치마크 설정

## 10. 성공 기준

### 10.1 기능적 요구사항
- ✅ 모든 기존 기능 유지
- ✅ 이미지 업로드 및 생성 정상 동작
- ✅ 반응형 디자인 지원
- ✅ 다크/라이트 테마 지원

### 10.2 비기능적 요구사항
- 🎯 페이지 로드 시간 < 3초
- 🎯 이미지 생성 시간 < 30초
- 🎯 모바일 호환성 100%
- 🎯 접근성 AA 등급

### 10.3 개발 품질
- 🎯 TypeScript 커버리지 100%
- 🎯 테스트 커버리지 > 80%
- 🎯 ESLint 오류 0개
- 🎯 빌드 경고 0개

---

**다음 단계**: Phase 1 구현 시작
**예상 완료**: 7-10일
**담당자**: 개발팀
**검토자**: 프로젝트 매니저