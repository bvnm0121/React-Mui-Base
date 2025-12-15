// app.tsx
import React from 'react';
import { Outlet } from 'react-router-dom'; // ✅ 자식 라우트가 여기로 렌더링
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import Theme from '@theme/theme';
import { GlobalStyles } from '@theme/GlobalStyle';

// (선택) 레이아웃 공통 컴포넌트가 있다면 여기서 import
// import Header from '@components/page_components/Header';
// import Footer from '@components/page_components/Footer';

// ⚠️ 주의: 여기서는 'react-router-dom'의 BrowserRouter/Routes/Route를 절대 import하지 않습니다.
// 또한 전역 스타일/Quill 색 등록은 client.tsx에서 1회만 임포트 완료.

const Root: React.FC = () => {
  return (
    <ThemeProvider theme={Theme}>
      <CssBaseline />
      <GlobalStyles />
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {/* <Header /> */}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Outlet />
        </main>
        {/* <Footer /> */}
      </div>
    </ThemeProvider>
  );
};

export default Root;
