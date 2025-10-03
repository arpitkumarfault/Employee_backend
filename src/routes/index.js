import express from 'express';
const router = express.Router();

router.get('/', (req, res) => {
    res.json('Welcome to Employee Management SAAS');
});

export default router;
