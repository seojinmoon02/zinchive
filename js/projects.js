const PROJECTS = [
  {
    id: 'project-01',
    title: 'Dangle',
    year: '2022',
    category: '제품',
    categories: ['제품'],
    role: 'Product Concept 100% · Visual 80%',
    cover: 'assets/images/projects/project-01/cover.jpg',
    media: [
      { type: 'image', src: 'assets/images/projects/project-01/01.jpg' },
      { type: 'image', src: 'assets/images/projects/project-01/02.jpg' },
      { type: 'image', src: 'assets/images/projects/project-01/03.jpg' },
      { type: 'image', src: 'assets/images/projects/project-01/04.jpg' },
      { type: 'image', src: 'assets/images/projects/project-01/05.jpg' },
      { type: 'image', src: 'assets/images/projects/project-01/06.jpg' }
    ],
    description: '동굴탐사 시 고정이 어려운 기존 텐트의 문제를 보완하여 디자인한 동굴탐사용 텐트'
  },
  {
    id: 'project-02',
    title: 'PERIOD',
    year: '2023',
    category: '제품',
    categories: ['제품'],
    role: 'Product Concept 50% · Visual 50%',
    cover: 'assets/images/projects/project-02/cover.jpg',
    media: [
      { type: 'image', src: 'assets/images/projects/project-02/01.jpg' },
      { type: 'image', src: 'assets/images/projects/project-02/02.jpg' },
      { type: 'image', src: 'assets/images/projects/project-02/03.jpg' },
      { type: 'image', src: 'assets/images/projects/project-02/04.jpg' },
      { type: 'video', src: 'assets/images/projects/project-02/video-01.mp4', poster: 'assets/images/projects/project-02/01.jpg' }
    ],
    description: '브라운 토스터기 리디자인 프로젝트'
  },
  {
    id: 'project-03',
    title: 'Hello,T',
    year: '2023',
    category: '그래픽 / 일러스트레이션',
    categories: ['그래픽'],
    role: 'Graphic 50%',
    cover: 'assets/images/projects/project-03/cover.jpg',
    media: [
      { type: 'video', src: 'assets/images/projects/project-03/video-01.mp4', poster: 'assets/images/projects/project-03/05.jpg' },
      { type: 'image', src: 'assets/images/projects/project-03/01.jpg' },
      { type: 'image', src: 'assets/images/projects/project-03/02.jpg' },
      { type: 'image', src: 'assets/images/projects/project-03/03.jpg' },
      { type: 'image', src: 'assets/images/projects/project-03/04.jpg' },
    ],
    description: '먼 미래 지구에서 버려진 두 가정용 로봇의 이야기를 담은 그래픽 애니메이션'
  },
  {
    id: 'project-04',
    title: 'Experiment with 꿍',
    year: '2024',
    category: '타이포그래피 / 그래픽',
    categories: ['타이포그래피'],
    role: '100%(Personal Project)',
    cover: 'assets/images/projects/project-04/cover.jpg',
    media: [
      { type: 'image', src: 'assets/images/projects/project-04/01.jpg' },
      { type: 'image', src: 'assets/images/projects/project-04/02.jpg' },
      { type: 'image', src: 'assets/images/projects/project-04/03.jpg' },
      { type: 'image', src: 'assets/images/projects/project-04/04.jpg' },
      { type: 'image', src: 'assets/images/projects/project-04/05.jpg' },
      { type: 'image', src: 'assets/images/projects/project-04/06.jpg' },
      { type: 'video', src: 'assets/images/projects/project-04/video-01.mp4', poster: 'assets/images/projects/project-04/08.jpg' }
    ],
    description: "꿍' 을 활용한 다양한 타이포 실험"
  },
  {
    id: 'project-05',
    title: '개복치 키우기',
    year: '2024',
    category: '편집디자인 / 일러스트레이션',
    categories: ['편집디자인', '일러스트레이션'],
    role: '100%(Personal Project)',
    cover: 'assets/images/projects/project-05/cover.jpg',
    media: [
      { type: 'image', src: 'assets/images/projects/project-05/01.jpg' },
      { type: 'image', src: 'assets/images/projects/project-05/02.jpg' },
      { type: 'image', src: 'assets/images/projects/project-05/03.jpg' },
      { type: 'image', src: 'assets/images/projects/project-05/04.jpg' },
      { type: 'image', src: 'assets/images/projects/project-05/05.jpg' }
    ],
    description: '알러지가 많은 저자를 위해 어머니가 해주셨던 음식을 담은 레시피북'
  },
  {
    id: 'project-06',
    title: '2012;RUMOR',
    year: '2024',
    category: '편집디자인 / 그래픽',
    categories: ['편집디자인'],
    role: '100%(Personal Project)',
    cover: 'assets/images/projects/project-06/cover.jpg',
    media: [
      { type: 'image', src: 'assets/images/projects/project-06/01.jpg' },
      { type: 'image', src: 'assets/images/projects/project-06/02.jpg' },
      { type: 'image', src: 'assets/images/projects/project-06/03.jpg' },
      { type: 'image', src: 'assets/images/projects/project-06/04.jpg' },
      { type: 'image', src: 'assets/images/projects/project-06/05.jpg' },
      { type: 'image', src: 'assets/images/projects/project-06/06.jpg' },
      { type: 'image', src: 'assets/images/projects/project-06/07.jpg' }
    ],
    description: '2012년 떠돌던 지구종말론을 주제로 소문이 퍼지는 과정을 시각적으로 표현한 아트북'
  },
  {
    id: 'project-07',
    title: 'Marry&Tom',
    year: '2024',
    category: '일러스트레이션 / 편집디자인',
    categories: ['일러스트레이션', '편집디자인'],
    role: '100%(Personal Project)',
    cover: 'assets/images/projects/project-07/cover.jpg',
    media: [
      { type: 'image', src: 'assets/images/projects/project-07/01.jpg' },
      { type: 'image', src: 'assets/images/projects/project-07/02.jpg' },
      { type: 'image', src: 'assets/images/projects/project-07/03.jpg' },
      { type: 'image', src: 'assets/images/projects/project-07/04.jpg' },
      { type: 'image', src: 'assets/images/projects/project-07/05.jpg' },
      { type: 'image', src: 'assets/images/projects/project-07/06.jpg' },
      { type: 'image', src: 'assets/images/projects/project-07/07.jpg' }
    ],
    description: '사람이 가위에 눌리는 이유를 판타지적으로 해석한 그림책'
  },
  {
    id: 'project-08',
    title: "What's in my fridge",
    year: '2024',
    category: '앱/웹',
    categories: ['앱/웹'],
    role: '100%(Personal Project)',
    cover: 'assets/images/projects/project-08/cover.jpg',
    media: [
      { type: 'image', src: 'assets/images/projects/project-08/01.jpg' },
      { type: 'video', src: 'assets/images/projects/project-08/video-01.mp4', poster: 'assets/images/projects/project-08/02.jpg' }
    ],
    description: '냉장고에 남은 식재료를 한눈에 보여주며 레시피를 추천해주는 웰빙앱'
  },
  {
    id: 'project-09',
    title: 'Fidget Toype',
    year: '2025',
    category: '앱/웹 / 타이포그래피',
    categories: ['앱/웹'],
    role: '100%(Personal Project)',
    cover: 'assets/images/projects/project-09/cover.jpg',
    media: [
      { type: 'image', src: 'assets/images/projects/project-09/01.jpg' },
      { type: 'image', src: 'assets/images/projects/project-09/02.jpg' },
      { type: 'video', src: 'assets/images/projects/project-09/video-01.mp4', poster: 'assets/images/projects/project-09/03.jpg' }
    ],
    description: "fidget toy+type' 의 합성어로 다양한 기록방식을 장난감처럼 재밌게 체험해볼 수 있는 인터렉티브 웹 https://seojinmoon02.github.io/typography/index.html"
  },
  {
    id: 'project-10',
    title: 'How can I get to N-tower?',
    year: '2025',
    category: '앱/웹 / 타이포그래피',
    categories: ['앱/웹'],
    role: '100%(Personal Project)',
    cover: 'assets/images/projects/project-10/cover.jpg',
    media: [
      { type: 'image', src: 'assets/images/projects/project-10/01.jpg' },
      { type: 'image', src: 'assets/images/projects/project-10/02.jpg' },
      { type: 'video', src: 'assets/images/projects/project-10/video-01.mp4', poster: 'assets/images/projects/project-10/03.jpg' }
    ],
    description: '우리나라 표지판은 얼마나 친절할까? https://seojinmoon02.github.io/typo2-archive/'
  },
  {
    id: 'project-11',
    title: 'Walkinn Walkinn',
    year: '2025',
    category: '제품',
    categories: ['제품'],
    role: '100%(Personal Project)',
    cover: 'assets/images/projects/project-11/cover.jpg',
    media: [
      { type: 'image', src: 'assets/images/projects/project-11/01.jpg' },
      { type: 'image', src: 'assets/images/projects/project-11/02.jpg' },
      { type: 'image', src: 'assets/images/projects/project-11/03.jpg' },
      { type: 'image', src: 'assets/images/projects/project-11/04.jpg' },
      { type: 'image', src: 'assets/images/projects/project-11/05.jpg' },
      { type: 'image', src: 'assets/images/projects/project-11/06.jpg' },
      { type: 'image', src: 'assets/images/projects/project-11/07.jpg' },
      { type: 'image', src: 'assets/images/projects/project-11/08.jpg' }
    ],
    description: '사람이 실제로 길을 걷는 시점을 반영한 방향감각과 공간지각이 필요한 보드게임 시리즈의 서울테마.'
  },
  {
    id: 'project-12',
    title: 'WAGL',
    year: '2026',
    category: '브랜딩',
    categories: ['브랜딩'],
    role: 'Concept 20% · Visual 100%',
    cover: 'assets/images/projects/project-12/cover.jpg',
    media: [
      { type: 'image', src: 'assets/images/projects/project-12/01.jpg' }
    ],
    description: '로마의 광장을 현대적으로 제해석한 오프라인 대화 플렛폼'
  }
];