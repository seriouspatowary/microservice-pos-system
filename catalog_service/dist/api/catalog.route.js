import express from 'express';
const router = express.Router();
router.post('/products', async (req, res, next) => {
    console.log(req.body);
    return res.status(201).json({ message: 'Create Product' });
});
export default router;
