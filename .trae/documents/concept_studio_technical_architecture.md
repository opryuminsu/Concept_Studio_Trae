# Concept Studio 기술 아키텍처 문서

## 1. 아키텍처 설계

```mermaid
graph TD
    A[사용자 브라우저] --> B[React 프론트엔드 애플리케이션]
    B --> C[Supabase SDK]
    C --> D[Supabase 서비스]
    D --> E[이미지 스토리지]
    D --> F[참조 이미지 데이터베이스]

    subgraph "프론트엔드 레이어"
        B
    end

    subgraph "서비스 레이어 (Supabase 제공)"
        D
        E
        F
    end
```

## 2. 기술 설명
- 프론트엔드: React@18 + TypeScript + Tailwind CSS@3 + Vite
- 백엔드: Supabase (이미지 스토리지 및 참조 이미지 메타데이터 관리)
- 이미지 처리: 클라이언트 사이드 Canvas API 또는 WebGL

## 3. 라우트 정의

| 라우트 | 목적 |
|-------|------|
| / | 메인 페이지, 모든 기능이 포함된 단일 페이지 애플리케이션 |
| /help | 도움말 페이지, 사용법 안내 (선택사항) |
| /settings | 설정 페이지, 애플리케이션 환경설정 (선택사항) |

## 4. API 정의

### 4.1 핵심 API

참조 이미지 조회
```
GET /api/reference-images
```

응답:
| 파라미터명 | 파라미터 타입 | 설명 |
|-----------|-------------|------|
| id | string | 참조 이미지 고유 ID |
| name | string | 참조 이미지 이름 |
| url | string | 이미지 URL |
| category | string | 이미지 카테고리 |
| thumbnail_url | string | 썸네일 이미지 URL |

예시
```json
[
  {
    "id": "ref_001",
    "name": "모던 아키텍처",
    "url": "https://supabase-storage-url/reference/modern-architecture.jpg",
    "category": "건축",
    "thumbnail_url": "https://supabase-storage-url/reference/thumbnails/modern-architecture-thumb.jpg"
  }
]
```

이미지 업로드
```
POST /api/upload-image
```

요청:
| 파라미터명 | 파라미터 타입 | 필수여부 | 설명 |
|-----------|-------------|----------|------|
| file | File | true | 업로드할 이미지 파일 |
| type | string | true | 이미지 타입 (input/result) |

응답:
| 파라미터명 | 파라미터 타입 | 설명 |
|-----------|-------------|------|
| success | boolean | 업로드 성공 여부 |
| url | string | 업로드된 이미지 URL |
| file_id | string | 파일 고유 ID |

## 5. 서버 아키텍처 다이어그램

```mermaid
graph TD
    A[클라이언트 / 프론트엔드] --> B[React 컴포넌트 레이어]
    B --> C[서비스 레이어]
    C --> D[Supabase SDK 레이어]
    D --> E[(Supabase 데이터베이스)]
    D --> F[Supabase 스토리지]

    subgraph 클라이언트
        B
        C
        D
    end
```

## 6. 데이터 모델

### 6.1 데이터 모델 정의

```mermaid
erDiagram
    REFERENCE_IMAGES {
        uuid id PK
        varchar name
        varchar url
        varchar category
        varchar thumbnail_url
        timestamp created_at
    }
    
    USER_UPLOADS {
        uuid id PK
        varchar file_name
        varchar file_url
        varchar file_type
        integer file_size
        timestamp created_at
    }
    
    GENERATION_HISTORY {
        uuid id PK
        uuid input_image_id FK
        json selected_reference_ids
        varchar result_image_url
        timestamp created_at
    }
    
    USER_UPLOADS ||--o{ GENERATION_HISTORY : "input_image_id"
```

### 6.2 데이터 정의 언어

참조 이미지 테이블 (reference_images)
```sql
-- 테이블 생성
CREATE TABLE reference_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    url TEXT NOT NULL,
    category VARCHAR(100),
    thumbnail_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 인덱스 생성
CREATE INDEX idx_reference_images_category ON reference_images(category);
CREATE INDEX idx_reference_images_created_at ON reference_images(created_at DESC);

-- 권한 설정
GRANT SELECT ON reference_images TO anon;
GRANT ALL PRIVILEGES ON reference_images TO authenticated;

-- 초기 데이터
INSERT INTO reference_images (name, url, category, thumbnail_url) VALUES
('모던 아키텍처', 'https://example.com/modern-arch.jpg', '건축', 'https://example.com/modern-arch-thumb.jpg'),
('자연 풍경', 'https://example.com/nature.jpg', '자연', 'https://example.com/nature-thumb.jpg'),
('추상 패턴', 'https://example