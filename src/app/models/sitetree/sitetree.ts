import HomeIcon from '@mui/icons-material/HomeOutlined';
import WorkIcon from '@mui/icons-material/WorkOutline';
import BookIcon from '@mui/icons-material/AutoStoriesOutlined';

interface SitemapEntry {
  url: string;
  displayText: string;
  icon: React.ElementType;
}

export const sitetree: Array<SitemapEntry> = [
  {
    url: '/',
    displayText: 'Home',
    icon: HomeIcon,
  },
  {
    url: '/about/resume',
    displayText: 'Resume',
    icon: WorkIcon,
  },
  {
    url: '/blog',
    displayText: 'Blog',
    icon: BookIcon,
  },
];
