import * as React from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";
import Container from "@mui/material/Container";
import { IoColorPalette } from "react-icons/io5";
function Section() {
  return (
    <>
      <Box borderRadius={20} >
        <Container >
        <Box textAlign={"center"}>
          <Typography
            variant="h4"
            fontWeight="bold"
            gutterBottom
            marginBottom={3}
            textAlign={"center"}
          >
            Service
          </Typography>
          <Typography variant="body" marginBottom={4}>
            Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
            consectetur velit
          </Typography>
        </Box>
        <Box >
            <Grid container spacing={1}>
            <Grid size={4}>
          <Card sx={{ maxWidth: 345, textAlign:"center"}}>
            <CardActionArea>
              <Box sx={{}}>
              <IoColorPalette size={80} color="#1976d2" />
              </Box>
                
              
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                Brand Identity Design
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                 Donec vel sapien augue integer urna vel turpis cursus porta aliquam ligula eget ultricies.
                </Typography>
              </CardContent>
            </CardActionArea>
            <CardActions>
              <Button size="small" color="primary" >
              Learn More

              </Button>
            </CardActions>
          </Card>
          </Grid>
          <Grid size={4}>
          <Card sx={{ maxWidth: 345 }}>
            <CardActionArea>
              <CardMedia
                component="img"
                height="140"
                image="/static/images/cards/contemplative-reptile.jpg"
                alt="green iguana"
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  Lizard
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Lizards are a widespread group of squamate reptiles, with over
                  6,000 species, ranging across all continents except Antarctica
                </Typography>
              </CardContent>
            </CardActionArea>
            <CardActions>
              <Button size="small" color="primary">
                Share
              </Button>
            </CardActions>
          </Card>
           </Grid>
          <Grid size={4}>
          <Card sx={{ maxWidth: 345 }}>
            <CardActionArea>
              <CardMedia
                component="img"
                height="140"
                image="/static/images/cards/contemplative-reptile.jpg"
                alt="green iguana"
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  Lizard
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  Lizards are a widespread group of squamate reptiles, with over
                  6,000 species, ranging across all continents except Antarctica
                </Typography>
              </CardContent>
            </CardActionArea>
            <CardActions>
              <Button size="small" color="primary">
                Share
              </Button>
            </CardActions>
          </Card>
          </Grid>
          </Grid>
        </Box>
        </Container>
      </Box>
    </>
  );
}

export default Section;
