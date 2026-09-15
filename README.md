# Minimal Portfolio

미니멀 포트폴리오 웹사이트입니다.  
모든 프로젝트는 `js/projects.js`에서 수정하고, 이미지/영상 파일은 `assets/images/projects/프로젝트ID/` 폴더에 넣어 관리합니다.

## 실행 방법

`index.html` 파일을 브라우저에서 열면 됩니다.

## 기본 폴더 구조

```txt
minimal-portfolio/
├── index.html
├── project.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── project.js
│   └── projects.js
└── assets/
    └── images/
        └── projects/
            ├── project-01/
            │   ├── cover.jpg
            │   ├── 01.jpg
            │   ├── 02.jpg
            │   └── 03.jpg
            ├── project-02/
            └── project-07/
```

## 프로젝트 데이터 수정 위치

프로젝트 정보는 `js/projects.js`의 `PROJECTS` 배열에서 수정합니다.

각 프로젝트는 아래 구조를 사용합니다.

```js
{
  id: 'project-08',
  title: 'New Project',
  year: '2026',
  category: '그래픽', // 그래픽, 웹/앱, 편집, 제품
  role: 'Graphic 100%',
  cover: 'assets/images/projects/project-08/cover.jpg',
  media: [
    { type: 'image', src: 'assets/images/projects/project-08/01.jpg' },
    { type: 'image', src: 'assets/images/projects/project-08/02.jpg' },
    { type: 'video', src: 'assets/images/projects/project-08/video-01.mp4', poster: 'assets/images/projects/project-08/poster-01.jpg' }
  ],
  description: '프로젝트 설명을 입력하세요.'
}
```

## 이미지 넣는 방법

예를 들어 `project-08`을 추가한다면 아래처럼 폴더를 만듭니다.

```txt
assets/images/projects/project-08/
├── cover.jpg
├── 01.jpg
├── 02.jpg
└── 03.jpg
```

그리고 `js/projects.js`에 아래처럼 넣습니다.

```js
media: [
  { type: 'image', src: 'assets/images/projects/project-08/01.jpg' },
  { type: 'image', src: 'assets/images/projects/project-08/02.jpg' },
  { type: 'image', src: 'assets/images/projects/project-08/03.jpg' }
]
```

## 영상 넣는 방법

원하는 프로젝트 폴더에 영상 파일을 넣습니다.

```txt
assets/images/projects/project-08/
├── cover.jpg
├── 01.jpg
├── 02.jpg
├── video-01.mp4
└── poster-01.jpg
```

그 다음 `media` 배열 원하는 위치에 영상 항목을 추가합니다.

```js
media: [
  { type: 'image', src: 'assets/images/projects/project-08/01.jpg' },
  { type: 'video', src: 'assets/images/projects/project-08/video-01.mp4', poster: 'assets/images/projects/project-08/poster-01.jpg' },
  { type: 'image', src: 'assets/images/projects/project-08/02.jpg' }
]
```

- `type: 'video'`는 영상이라는 뜻입니다.
- `src`는 영상 파일 위치입니다.
- `poster`는 영상이 재생되기 전 보이는 썸네일 이미지입니다.
- `poster`는 생략해도 되지만, 넣는 것을 추천합니다.

## 지원하는 영상 형식

브라우저 호환성을 위해 `.mp4`를 가장 추천합니다.  
`.webm`, `.mov`도 경로로 넣을 수 있지만, 일부 브라우저에서는 재생이 불안정할 수 있습니다.

## 여러 프로젝트에 영상 추가하기

어떤 프로젝트든 같은 방식으로 추가하면 됩니다.

예시: `project-03`에 영상 추가

```txt
assets/images/projects/project-03/
├── cover.jpg
├── 01.jpg
├── 02.jpg
├── video-01.mp4
└── poster-01.jpg
```

```js
media: [
  { type: 'image', src: 'assets/images/projects/project-03/01.jpg' },
  { type: 'video', src: 'assets/images/projects/project-03/video-01.mp4', poster: 'assets/images/projects/project-03/poster-01.jpg' },
  { type: 'image', src: 'assets/images/projects/project-03/02.jpg' }
]
```

## 새 프로젝트 추가하기

1. `assets/images/projects/` 안에 새 폴더를 만듭니다. 예: `project-08`
2. `cover.jpg`, 상세 이미지, 영상 파일을 넣습니다.
3. `js/projects.js`의 `PROJECTS` 배열 끝에 새 프로젝트 데이터를 추가합니다.
4. `category`는 `그래픽`, `웹/앱`, `편집`, `제품` 중 하나로 입력합니다.

## 라이트박스 갤러리

상세 페이지에서 이미지나 영상을 클릭하면 배경이 흐려지는 갤러리 뷰가 열립니다.

- 이미지는 원본 비율을 유지해서 표시됩니다.
- 영상은 갤러리 뷰에서 재생 컨트롤이 보입니다.
- 좌우 화살표 또는 하단 점 버튼으로 이미지/영상을 넘길 수 있습니다.
