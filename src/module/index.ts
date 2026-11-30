
import { Router } from "express";
import AuthRouter from './Authanction/Authanction.contrlloer'
import FollowRouter from './Follow/Follow.contrlloer'
import PostRouter from './post/post.controller'
import CommentRouter from './Comment/comment.contrlloer'
const router = Router()
router.use(AuthRouter)
router.use(FollowRouter)
router.use(PostRouter)
router.use(CommentRouter)

export default router