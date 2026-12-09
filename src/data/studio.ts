export const studio = {
  name: '개인 앱 스튜디오',
  description: '일상을 편하게 해주는 생활 앱과 잠깐의 여유를 채워 주는 미니게임을 만듭니다.',
  englishName: 'Independent App Studio',
  englishDescription: 'I make apps that simplify everyday tasks and mini-games for quick breaks.',
  email: 'als22725@gmail.com',
  logo: '/favicon.svg',
  featuredAppId: 'where-did-i-put-it',
}

export const studioCopy = (locale: 'ko' | 'en') => locale === 'en'
  ? { name: studio.englishName, description: studio.englishDescription }
  : studio
