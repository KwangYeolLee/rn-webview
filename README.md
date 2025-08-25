# React Native WebView 앱

React Native Expo를 사용하여 만든 웹뷰 기반 웹 앱입니다.

## 주요 기능

- **웹뷰 스크린**: 저장된 URL을 사용하여 웹페이지를 표시
- **설정 스크린**: 웹뷰에서 사용할 URL을 입력하고 저장
- **네비게이션**: React Navigation을 사용한 화면 간 이동
- **데이터 저장**: AsyncStorage를 사용한 URL 영구 저장

## 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 컴포넌트
│   ├── CustomButton.js
│   ├── CustomInput.js
│   └── SectionHeader.js
├── navigation/          # 네비게이션 설정
│   └── AppNavigator.js
├── screens/            # 앱 스크린
│   ├── WebViewScreen.js
│   └── SettingsScreen.js
└── utils/              # 유틸리티 함수
    ├── constants.js
    └── storage.js
```

## 설치 및 실행

1. 의존성 설치:
```bash
npm install
```

2. 앱 실행:
```bash
npx expo start
```

3. 플랫폼 선택:
   - `a` - Android
   - `i` - iOS
   - `w` - Web

## 사용법

1. **웹뷰 화면**: 앱 시작 시 기본 화면으로, 저장된 URL의 웹페이지를 표시합니다.
2. **설정 버튼**: 웹뷰 화면 상단의 '설정' 버튼을 눌러 설정 화면으로 이동합니다.
3. **URL 설정**: 설정 화면에서 새로운 URL을 입력하고 저장할 수 있습니다.
4. **기본값 초기화**: '기본값으로 초기화' 버튼으로 Google 홈페이지로 되돌릴 수 있습니다.
5. **저장된 URL 삭제**: '저장된 URL 삭제' 버튼으로 저장된 URL을 완전히 제거할 수 있습니다.

## 기술 스택

- React Native
- Expo
- React Navigation
- React Native WebView
- AsyncStorage
- ESLint

## 주요 컴포넌트

### WebViewScreen
- 웹뷰를 표시하는 메인 스크린
- 설정 버튼을 통해 설정 화면으로 이동
- 로딩 상태 표시

### SettingsScreen
- URL 입력 및 저장
- URL 형식 검증
- 저장된 URL 관리

### AppNavigator
- 스택 네비게이션을 사용한 화면 간 이동
- 커스텀 애니메이션 효과

## 데이터 저장

- AsyncStorage를 사용하여 URL을 로컬에 저장
- 앱 재시작 시에도 저장된 URL 유지
- 기본값: Google 홈페이지 (https://www.google.com)
- 상수는 `src/utils/constants.js`에서 중앙 관리

## 스타일링

- 모던하고 깔끔한 UI 디자인
- 반응형 레이아웃
- 플랫폼별 최적화 (iOS/Android)
- 접근성을 고려한 색상 및 크기 설정
