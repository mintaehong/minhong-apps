import type { AppConfig } from '../../../types/app'
import { faq } from './faq'

export default {
  id: 'where-did-i-put-it',
  name: '어디 뒀지?',
  englishName: 'Where Did I Put It?',
  icon: '/images/apps/where-did-i-put-it/icon.png',
  color: '#3F72AF',
  shortDescription: '물건을 어디에 뒀는지 기록하고, 필요할 때 바로 찾으세요.',
  description: '집, 방, 서랍처럼 실제로 물건을 보관하는 장소를 폴더로 정리해 보세요. 물건을 사진이나 이름으로 기록하면 필요할 때 어디에 뒀는지 쉽게 찾을 수 있습니다.',
  features: [
    '보관 장소 생성 및 관리', '계층형 보관 장소 구성', '물건 사진 및 이름 등록',
    '물건 검색', '보관 위치 확인', '사진 중심의 직관적인 화면',
  ],
  screenshots: [
    { src: '/images/apps/where-did-i-put-it/screenshots/홈_화면.png', alt: '어디 뒀지? 앱 홈 화면' },
    { src: '/images/apps/where-did-i-put-it/screenshots/보관함.png', alt: '보관 장소를 모아 보는 보관함 화면' },
    { src: '/images/apps/where-did-i-put-it/screenshots/보관_물품.png', alt: '보관 장소에 등록된 물건 목록 화면' },
    { src: '/images/apps/where-did-i-put-it/screenshots/공간_추가.png', alt: '새 보관 공간을 추가하는 화면' },
    { src: '/images/apps/where-did-i-put-it/screenshots/물건_추가.png', alt: '새 물건을 등록하는 화면' },
  ],
  status: 'in-development',
  instructions: [
    '보관함에서 집이나 회사처럼 물건을 보관하는 장소를 만들어요.',
    '필요하면 그 안에 방, 서랍 같은 하위 장소를 추가해요.',
    '물건을 추가하고 이름이나 사진으로 기록해요.',
    '물건이 필요할 때 이름으로 검색해 저장한 보관 위치를 확인해요.',
  ],
  faq,
} satisfies AppConfig

