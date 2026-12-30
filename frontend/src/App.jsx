import { Box, Container, Typography } from '@mui/material';

function App() {
  return (
    <Box component="main" sx={{ minHeight: '100vh', py: { xs: 8, md: 14 } }}>
      <Container maxWidth="md">
        <Typography component="p" color="primary" fontWeight={700}>
          PLAYMATE
        </Typography>
        <Typography component="h1" variant="h2" sx={{ mt: 2, fontWeight: 800 }}>
          게임 친구와 함께하는 소셜 공간
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 2, maxWidth: 640 }}>
          PlayMate 개발 환경이 준비되었습니다. 소셜 피드와 게임 커뮤니티를 위한 기본 화면입니다.
        </Typography>
      </Container>
    </Box>
  );
}

export default App;
