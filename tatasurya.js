const express = require('express');
   const router = express.Router();

   // Define the home page route
   router.get('/', (req, res) => {
     res.render('tatasurya', { title: 'Home Page' });
   });

   module.exports = router;