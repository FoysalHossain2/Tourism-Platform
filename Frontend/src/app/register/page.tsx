import Box from '@mui/material/Box';
import RegisterCard from '@/components/auth/RegisterCard';

export default function RegisterPage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#FFFFFF',
        p: { xs: 2, sm: 4 },
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 480,
          bgcolor: '#FFFFFF',
          borderRadius: '10px',
          border: '1px solid #ECECEC',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08), 0 2px 10px rgba(0, 0, 0, 0.04)',
          p: { xs: 3, sm: 4.5 },
        }}
      >
        <RegisterCard />
      </Box>
    </Box>
  );
}
