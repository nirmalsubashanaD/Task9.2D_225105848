import React from 'react';
import {
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Box
} from '@mui/material';

const PostTypeSelector = ({ postType, setPostType }) => {
  return (
    <FormControl component="fieldset" fullWidth>
      <Box display="flex" alignItems="center">
        <FormLabel component="legend" sx={{ marginRight: 2 }}>
          Select Post Type
        </FormLabel>

        <RadioGroup
          row
          name="post-type"
          value={postType}
          onChange={(e) => setPostType(e.target.value)}
        >
          <FormControlLabel
            value="question"
            control={<Radio />}
            label="Question"
          />
          <FormControlLabel
            value="article"
            control={<Radio />}
            label="Article"
          />
          {/* <FormControlLabel
            value="articleview"
            control={<Radio />}
            label="View Articles"
          /> */}
          <FormControlLabel
            value="questionlist"
            control={<Radio />}
            label="View Question"
          />
        </RadioGroup>
      </Box>
    </FormControl>
  );
};

export default PostTypeSelector;
