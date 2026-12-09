export const studio = {
  name: '개인 앱 스튜디오',
  description: '일상의 작은 불편을 줄이는 앱을 만듭니다.',
  englishName: 'Independent App Studio',
  englishDescription: 'I build apps that make everyday tasks a little easier.',
  email: 'als22725@gmail.com',
  logo: '/favicon.svg',
  featuredAppId: 'where-did-i-put-it',
}

export const studioCopy = (locale: 'ko' | 'en') => locale === 'en'
  ? { name: studio.englishName, description: studio.englishDescription }
  : studio
