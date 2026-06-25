import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import MuiCard from '@mui/material/Card';
import Checkbox from '@mui/material/Checkbox';
import Divider from '@mui/material/Divider';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
// import Link from '@mui/material/Link';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import { useContext, useState } from 'react';
import "../css/Authentication.css"
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import Snackbar from "@mui/material/Snackbar";

const Card = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'center',
  width: '100%',
  marginTop:'5rem',
  background:'rgba(255, 255, 255, 0.08)',
  backdropFilter:'blur(12px)',
  WebkitBackdropFilter:'blur(12px)',
  border:'1px solid rgba(255, 255, 255, 0.15)',
  color:'white',
  borderRadius:'20px',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  [theme.breakpoints.up('sm')]: {
    width: '450px',
  },
}));

export default function SignUp() {
  const [error, setError]=useState()
  const [Message, setMessage]=useState()
  const [formState, setFormState]=useState()
  const [open, setOpen] = useState(false);
  const [username, setUsername]=useState("");
  const [password, setPassword]=useState("");
  const [name, setName]=useState("")

  const {handleRegister, handleLogin}=useContext(AuthContext)
  
    const handleAuthRegister=async(e)=>{
      try {
        e.preventDefault()
        let result = await handleRegister(name,username,password);
        console.log(result)
        setMessage(result)
        setOpen(true)

      } catch (error) {
        let message=(error.response.data.message)
        setError(message)
      }
    }

  return (
    <Card variant="outlined">
      <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
        {/* <SitemarkIcon /> */}
      </Box>
      <Typography
        component="h1"
        variant="h4"
        sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)', }}
      >
        Sign Up
      </Typography>
      <Box
        component="form"
        noValidate
        sx={{ display: 'flex', flexDirection: 'column', width: '100%', gap: 2, }}
      >
        <FormControl>
          <FormLabel htmlFor="username" sx={{color:"white"}}>Username</FormLabel>
          <TextField
            sx={{
                "& .MuiInputBase-input": {
                color: "white",
              },
            }}
            id="username"
            type="text"
            name="username"
            placeholder="Username"
            autoFocus
            required
            fullWidth
            variant="outlined"
            value={username}
            onChange={(e)=>{setUsername(e.target.value)}}
          />
        </FormControl>
        <FormControl>
          <FormLabel htmlFor="name" sx={{color:"white"}}>Name</FormLabel>
          <TextField
            sx={{
                "& .MuiInputBase-input": {
                color: "white",
              },
            }}
            id="name"
            type="text"
            name="name"
            placeholder="name"
            autoFocus
            required
            fullWidth
            variant="outlined"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </FormControl>
        <FormControl>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <FormLabel htmlFor="password" sx={{color:"white"}}>Password</FormLabel>
          </Box>
          <TextField
            name="password"
            sx={{
                "& .MuiInputBase-input": {
                color: "white",
              },
            }}
            placeholder="••••••"
            type="password"
            id="password"
            autoComplete="current-password"
            autoFocus
            required
            fullWidth
            variant="outlined"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <p style={{color:"red"}}>{error}</p>
        </FormControl>
        <Button type="submit" className='Signin' fullWidth variant="contained" onClick={handleAuthRegister}>
          Sign Up
        </Button>
        <Typography sx={{ textAlign: 'center' }}>
          Already have an account?{' '}
          <span>
            <Link to={"/auth/signin"} className='Signup'>
              Sign In
            </Link>
          </span>
        </Typography>
      </Box>
      <Snackbar>
        open={open}
        autoHideDuration={4000}
        message={Message}
      </Snackbar>
    </Card>
  );
}