import { useState } from 'react';
import { businessFounderList } from './data';

import Container from '@mui/material/Container';
import Box from '@mui/material/Box';

import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActions from '@mui/material/CardActions';

import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import Collapse from '@mui/material/Collapse';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';

import "./App.css";

// Styled ExpandMore button (same logic as prof, JSX version)
const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme, expand }) => ({
  marginLeft: 'auto',
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest,
  }),
  transform: !expand ? 'rotate(0deg)' : 'rotate(180deg)',
}));

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const hasNext = index < businessFounderList.length - 1;

  function handleNextClick() {
    if (hasNext) {
      setIndex(index + 1);
    } else {
      setIndex(0);
    }
    setExpanded(false);
  }

  function handleBackClick() {
    if (index === 0) {
      setIndex(businessFounderList.length - 1);
    } else {
      setIndex(index - 1);
    }
    setExpanded(false);
  }

  const handleExpandClick = () => {
    setExpanded(!expanded);
  };

  const businessFounder = businessFounderList[index];

  return (
    <Container maxWidth="md">
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          p: 2
        }}
      >
        <Card variant="outlined" sx={{ width: "100%", maxWidth: 600 }}>
          <CardHeader
            title="GLOBAL BUSINESS FOUNDERS"
            subheader="Joshua Parungao - C-PEITEL3 - BSIT 3A"
            sx={{ textAlign: "center" }}
          />

          <CardActions disableSpacing sx={{ justifyContent: "center" }}>
            <Stack direction="row" spacing={2}>
              <Button variant="contained" onClick={handleBackClick}>
                Back
              </Button>
              <Button variant="contained" onClick={handleNextClick}>
                Next
              </Button>
            </Stack>
          </CardActions>

          <CardMedia
            component="img"
            height="250"
            sx={{ padding: "1em 1em 0 1em", objectFit: "contain" }}
            image={businessFounder.url}
            alt={businessFounder.alt}
          />

          <CardContent sx={{ textAlign: "center" }}>
            <Typography variant="h4" gutterBottom>
              {businessFounder.name}
            </Typography>

            <Typography variant="h6" gutterBottom>
              {index + 1 + " of " + businessFounderList.length}
            </Typography>
          </CardContent>

          <CardActions disableSpacing>
            <ExpandMore
              expand={expanded}
              onClick={handleExpandClick}
              aria-expanded={expanded}
              aria-label="show more"
            >
              <ExpandMoreIcon sx={{ fontSize: 40 }} />
            </ExpandMore>
          </CardActions>

          <Collapse in={expanded} timeout="auto" unmountOnExit>
            <CardContent>
              <Typography sx={{ mb: 2 }}>
                {businessFounder.description}
              </Typography>
            </CardContent>
          </Collapse>
        </Card>
      </Box>
    </Container>
  );
}