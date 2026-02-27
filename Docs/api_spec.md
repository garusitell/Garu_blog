# REST API 명세서 - Garu's BLOG

이 문서는 Garu's BLOG의 프론트엔드와 백엔드 간 통신을 위한 API 규격을 정의합니다. 모든 API의 기본 경로는 `/api`로 시작합니다.

## 1. 포스트 (Posts)

### 1.1. 전체 포스트 목록 조회
- **Endpoint**: `/posts`
- **Method**: `GET`
- **Query Parameters**:
    - `category` (optional): 카테고리별 필터링
    - `tag` (optional): 태그별 필터링
    - `page` (optional, default: 0): 페이지 번호
- **Output (Success - 200 OK)**:
```json
[
  {
    "id": 1,
    "title": "나만의 블로그 프로젝트 시작하기",
    "excerpt": "Spring Boot와 React를 사용하여...",
    "category": "Backend",
    "tags": ["Spring Boot", "React"],
    "thumbnail": "https://...",
    "createdAt": "2024-02-23T12:00:00",
    "author": "iseonbin"
  },
  ...
]
```

### 1.2. 포스트 상세 조회
- **Endpoint**: `/posts/{id}`
- **Method**: `GET`
- **Output (Success - 200 OK)**:
```json
{
  "id": 1,
  "title": "나만의 블로그 프로젝트 시작하기",
  "content": "# 프로젝트의 시작\n개발자라면 누구나...",
  "category": "Backend",
  "tags": ["Spring Boot", "React"],
  "thumbnail": "https://...",
  "createdAt": "2024-02-23T12:00:00",
  "updatedAt": "2024-02-23T12:00:00",
  "author": "iseonbin"
}
```

### 1.3. 새 포스트 작성 (관리자 권한 필요)
- **Endpoint**: `/posts`
- **Method**: `POST`
- **Input (JSON Body)**:
```json
{
  "title": "새로운 글 제목",
  "content": "마크다운 본문 내용...",
  "category": "AI",
  "tags": ["AI", "Tech"],
  "thumbnail": "https://..."
}
```
- **Output (Success - 201 Created)**: 생성된 포스트 객체

### 1.4. 포스트 수정 (관리자 권한 필요)
- **Endpoint**: `/posts/{id}`
- **Method**: `PUT`
- **Input (JSON Body)**: 작성 시와 동일 (전체 교체 또는 부분 업데이트)
- **Output (Success - 200 OK)**: 수정된 포스트 객체

### 1.5. 포스트 삭제 (관리자 권한 필요)
- **Endpoint**: `/posts/{id}`
- **Method**: `DELETE`
- **Output (Success - 204 No Content)**: 성공 시 바디 없음

---

## 2. 카테고리 및 태그 (Metadata)

### 2.1. 사용 중인 모든 태그 목록 조회
- **Endpoint**: `/posts/tags`
- **Method**: `GET`
- **Output (200 OK)**: `["Spring Boot", "React", "AI", ...]`

### 2.2. 사용 중인 카테고리 목록 조회
- **Endpoint**: `/posts/categories`
- **Method**: `GET`
- **Output (200 OK)**: `["Backend", "Server", "AI"]`

---

## 3. AI 및 RAG (AI & Chat)

### 3.1. AI 챗봇 질문 및 답변
- **Endpoint**: `/ai/chat`
- **Method**: `POST`
- **Input (JSON Body)**:
```json
{
  "message": "스프링 부트 설정 어떻게 해?"
}
```
- **Output (Success - 200 OK)**:
```json
{
  "answer": "스프링 부트 설정은 application.yml 파일을 통해 가능합니다. 블로그의 '나만의 블로그 프로젝트 시작하기' 포스트에 따르면...",
  "sources": [
    {
      "id": 1,
      "title": "나만의 블로그 프로젝트 시작하기",
      "url": "/post/1"
    }
  ]
}
```

### 3.2. 포스트 인덱싱 (내부용/관리자)
- **Endpoint**: `/ai/index`
- **Method**: `POST`
- **Description**: 모든 포스트 또는 특정 포스트를 Vector DB에 임베딩하여 동기화합니다.

---

## 4. 공통 상태 코드
- `200 OK`: 요청 성공
- `201 Created`: 자원 생성 성공
- `204 No Content`: 자원 삭제/수행 성공 (반환 값 없음)
- `400 Bad Request`: 잘못된 요청 (파라미터 오류 등)
- `401 Unauthorized`: 인증 실패 (관리자 로그인 필요)
- `404 Not Found`: 자원을 찾을 수 없음
- `500 Internal Server Error`: 서버 내부 오류
