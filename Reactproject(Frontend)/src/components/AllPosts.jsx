import React from 'react'
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import SearchIcon from '@mui/icons-material/Search';
import {
    Card,
    Grid,
    Typography,
    TextField,
    InputAdornment,
    Box,
  } from "@mui/material";
  import axios from "axios";
  import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';

const AllPosts = () => {
    const [post, setPost] = useState(null);
    const [searchKeyword, setSearchKeyword] = useState('');
    const [filteredPosts, setFilteredPosts] = useState(null);
    const navigate = useNavigate();

const handleEdit = (id) => {
  navigate("/edit",{state:{id}});
}

    useEffect(() => {
        const fetchInitialPosts = async () => {
            const response = await axios.get(`http://localhost:8080/jobPosts`);
            setPost(response.data);
            setFilteredPosts(response.data);
        }
         fetchInitialPosts();
      }, []);

      const handleDelete = (id) => {
        async function deletePost() {
          await axios.delete(`http://localhost:8080/jobPost/delete/${id}`);
          console.log("Delete")
      }
      deletePost();
      window.location.reload();
      }

      const handleSearch = async (keyword) => {
        if (keyword.trim() === '') {
          // If search is empty, show all posts
          const response = await axios.get(`http://localhost:8080/jobPosts`);
          setFilteredPosts(response.data);
        } else {
          // Search using the backend API
          try {
            const response = await axios.get(`http://localhost:8080/jobPosts/search/${encodeURIComponent(keyword)}`);
            setFilteredPosts(response.data);
          } catch (error) {
            console.error('Search error:', error);
            setFilteredPosts([]);
          }
        }
      }

      const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchKeyword(value);
        handleSearch(value);
      }

  return (
    <>
      <Grid container spacing={2} sx={{ margin: "2%" }}>
      <Grid item xs={12} sx={12} md={12} lg={12}>
        <Box sx={{ marginBottom: "2%", display: "flex", justifyContent: "center" }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search jobs by profile or description..."
            value={searchKeyword}
            onChange={handleSearchChange}
            sx={{ maxWidth: "600px" }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Grid>
      {filteredPosts && filteredPosts.length > 0 ? (
        filteredPosts.map((p) => {
          return (
            <Grid key={p.id} item xs={12} md={6} lg={4}>
              <Card sx={{ padding: "3%", overflow: "hidden", width: "84%", backgroundColor:"#ADD8E6" }}>
                <Typography        
                  variant="h5"
                  sx={{ fontSize: "2rem", fontWeight: "600", fontFamily:"sans-serif" }}
                >
             {p.postProfile}
                </Typography>
                <Typography  sx={{ color: "#585858", marginTop:"2%", fontFamily:"cursive" }} variant="body" >
                  Description: {p.postDesc}
                </Typography>
                <br />
                <br />
                <Typography variant="h6" sx={{ fontFamily:"unset", fontSize:"400"}}>
                  Experience: {p.reqExperience} years
                </Typography>
                <Typography sx={{fontFamily:"serif",fontSize:"400"}} gutterBottom  variant="body">Skills : </Typography>
                {p.postTechStack && p.postTechStack.map((s, i) => {
                  return (
                    <Typography variant="body" gutterBottom key={i}>
                      {s} .
                      {` `}
                    </Typography>
                  );
                })}
               <DeleteIcon onClick={() => handleDelete(p.id)} sx={{ cursor: "pointer", marginRight: "10px" }} />
                <EditIcon onClick={() => handleEdit(p.id)} sx={{ cursor: "pointer" }} />
              </Card>
            </Grid>
          );
        })
      ) : (
        <Grid item xs={12}>
          <Typography variant="h6" align="center" sx={{ marginTop: "5%" }}>
            {searchKeyword ? 'No jobs found matching your search.' : 'No jobs available.'}
          </Typography>
        </Grid>
      )}
    </Grid>
    </>
 
  )
}

export default AllPosts