const express = require('express'); 
const jwt = require('jsonwebtoken'); 

const router = express.Router(); 

router.post('/demo-token', (req, res) => { 
    const demoUser = { 
        id: 1, 
        name: 'Demo Student Administrator', 
        role: 'admin' 
    }; 
    
const token = jwt.sign( 
    demoUser, 
    process.env.JWT_SECRET, 
    { 
        expiresIn: process.env.JWT_EXPIRES_IN || '1h' 
    } 
); 

res.json({ 
    message: 'Demo token generated successfully.', 
    token: token 
    }); 
}); 

module.exports = router;