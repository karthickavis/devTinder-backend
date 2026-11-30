# devtinder apis

# authRouter
- post/signup
- post/login
- post/logout

# profileRouter
- get/profile/view
- patch/profile/edit
- patch/profile/password

# connectionRequestRouter
- post/request/send/interest/:userid
- post/request/send/ignored/:userid
- post/request/review/accepted/:requestId
- post/request/review/rejeceted/:requestId

# userRouter
- get/user/connection
- get/user/requests
- get/user/feed - get you the profile of others users on platform


status : ignore,interested,accepted,rejected