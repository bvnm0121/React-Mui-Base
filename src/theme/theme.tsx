import { createTheme } from "@mui/material/styles";
import './fonts/fonts.css';

// ✅ Material UI에서 Theme를 실질적으로 생성
const Theme = createTheme({
  // typography: {
  //   fontFamily: 'AlfaSlabOne-Regular'
  // },
  palette: {
    mode: "light",
    primary: {
      main: '#573125',
    },
    secondary: {
      main: '#D3E6EC', // ✅ Soft teal for highlights
    },
    background: {
      default: '#ffffff',
    },
  },

  // ✅ 테마 글자 정리
  typography: {
    fontFamily: 'Roboto, sans-serif',
    h1: {
      fontSize: '2.25rem', // ≒ 36px
      fontWeight: 700,
      lineHeight: 1.2,
      margin: '1.2em 0 0.6em',
    },
    h2: {
      fontSize: '1.875rem', // ≒ 30px
      fontWeight: 600,
      lineHeight: 1.3,
      margin: '1.1em 0 0.5em',
    },
    h3: {
      fontSize: '1.5rem', // ≒ 24px
      fontWeight: 500,
      lineHeight: 1.4,
      margin: '1em 0 0.4em',
    },
    h4: {
      fontSize: '1.25rem', // ≒ 20px
      fontWeight: 500,
      lineHeight: 1.5,
    },
    h5: {
      fontSize: '1.125rem', // ≒ 18px
      fontWeight: 500,
    },
    h6: {
      fontSize: '1rem', // ≒ 16px
      fontWeight: 500,
    },
    subtitle1: {
      fontSize: '1rem',
      fontWeight: 500,
      lineHeight: 1.6,
      letterSpacing: '0.00938em',
    },
    subtitle2: {
      fontSize: '0.875rem',
      fontWeight: 500,
      lineHeight: 1.5,
      letterSpacing: '0.00714em',
    },
    body1: {
      fontSize: '1rem', // 기본 본문
      fontWeight: 400,
      lineHeight: 1.6,
      letterSpacing: '0.03125em',
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 400,
      lineHeight: 1.5,
      letterSpacing: '0.01786em',
    },
    caption: {
      fontSize: '0.75rem',
      fontWeight: 400,
      lineHeight: 1.3,
      letterSpacing: '0.03333em',
    },
    overline: {
      fontSize: '0.75rem',
      fontWeight: 600,
      lineHeight: 2,
      letterSpacing: '0.08333em',
      textTransform: 'uppercase',
    },
    button: {
      fontSize: '0.875rem',
      fontWeight: 600,
      lineHeight: 1.75,
      letterSpacing: '0.02857em',
      textTransform: 'none', // 대문자 자동 변환 방지
    },
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => {
        return {
          html: {
            scrollBehavior: 'smooth',
          },
          body: {
            lineHeight: 1.5,
            backgroundColor: theme.palette.background.default,
            color: '#222',
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
          },

          h1: theme.typography.h1,
          h2: theme.typography.h2,
          h3: theme.typography.h3,
          h4: theme.typography.h4,
          h5: theme.typography.h5,
          h6: theme.typography.h6,
          p: theme.typography.body1,

          em: {
            fontStyle: 'italic',
          },
          blockquote: {
            borderLeft: '4px solid #ccc',
            paddingLeft: '1em',
            color: '#555',
            fontStyle: 'italic',
            margin: '1em 0',
          },
          ol: {
            marginLeft: '1.5em',
            paddingLeft: '0.5em',
            listStyleType: 'decimal',
            ...theme.typography.body1,
          },
          ul: {
            marginLeft: '1.5em',
            paddingLeft: '0.5em',
            listStyleType: 'disc',
            ...theme.typography.body1,
          },
          li: {
            margin: '0.25em 0',
            ...theme.typography.body1,
          },

          '.ql-align-right': { textAlign: 'right' },
          '.ql-align-center': { textAlign: 'center' },
          '.ql-align-left': { textAlign: 'left' },
          '.ql-indent-1': { paddingLeft: '24px !important' },
          '.ql-indent-2': { paddingLeft: '48px !important' },
          '.ql-indent-3': { paddingLeft: '72px !important' },
          '.ql-indent-4': { paddingLeft: '96px !important' },
          '.ql-indent-5': { paddingLeft: '120px !important' },
          '.ql-indent-6': { paddingLeft: '144px !important' },
          '.ql-indent-7': { paddingLeft: '168px !important' },
          '.ql-indent-8': { paddingLeft: '192px !important' },
          '.ql-syntax': {
            backgroundColor: '#fafafa !important', // snow.css 덮어쓰기
            color: '#1f2937 !important',            // 기본 글자색(토큰은 hljs가 덮어씀)
            padding: '0.75rem 1rem',
            borderRadius: '8px',
            border: '1px solid #eee',
            fontFamily: "'Fira Code','Consolas',monospace",
            fontSize: '0.9rem',
            lineHeight: 1.6,
            overflowX: 'auto',
          },
        };
      },
    },
  },
});


export default Theme;