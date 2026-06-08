import { ButtonGroup, Button as MuiButton } from '@mui/material'

const Button = () => {
  return (
    <div>
      <ButtonGroup variant="contained" color="primary">
        <MuiButton>Hello</MuiButton>
        <MuiButton>World</MuiButton>
      </ButtonGroup>
    </div>
  )
}

export default Button
