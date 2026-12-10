import type { SxProps, Theme } from '@mui/material';

/** MUI Switch styling mapped onto the site tokens (neutral off, primary on). */
export const switchSx: SxProps<Theme> = {
  '& .MuiSwitch-switchBase': {
    color: 'var(--muted)',
    '&:hover': {
      backgroundColor: 'color-mix(in srgb, var(--muted) 10%, transparent)',
    },
  },
  '& .MuiSwitch-switchBase + .MuiSwitch-track': {
    backgroundColor: 'var(--border-strong)',
    opacity: 1,
  },
  '& .MuiSwitch-switchBase.Mui-checked': {
    color: 'var(--primary)',
    '&:hover': {
      backgroundColor: 'var(--primary-soft)',
    },
  },
  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
    backgroundColor: 'var(--primary)',
    opacity: 0.45,
  },
  '& .MuiSwitch-switchBase.Mui-focusVisible .MuiSwitch-thumb': {
    outline: '2px solid var(--primary)',
    outlineOffset: '2px',
  },
};
