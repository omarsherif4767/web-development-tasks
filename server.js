const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static("public")); // serve the UI from the public folder

//  "Database" (just arrays in memory) 
const posts = [];
const comments = [];
let nextPostId = 1;
let nextCommentId = 1;

// helper: find a post by the :id in the URL (returns undefined if not found)
function findPost(req) {
  const id = Number(req.params.id);
  return posts.find((p) => p.id === id);
}

//  POSTS 

// Create a post  (the example from the slides, + an id)
app.post("/posts", (req, res) => {
  // receive a JSON payload like {"title": "...", "content": "..."}
  if (!req.body || !req.body["title"] || !req.body["content"]) {
    return res.status(400).json({ error: "title and content are required" });
  }
  const post = {
    id: nextPostId++,
    title: req.body["title"],
    content: req.body["content"],
  };
  console.log(`Adding this new post ${JSON.stringify(post)}`);
  posts.push(post);
  console.log(`Posts: ${JSON.stringify(posts)}`);
  res.status(201).json(post);
});

// Get all posts
app.get("/posts", (req, res) => {
  res.json(posts);//send whole array as jason
});

// Get one post
app.get("/posts/:id", (req, res) => {
  const post = findPost(req);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post);
});

// Update a post (only the fields that are sent are changed)
app.put("/posts/:id", (req, res) => {
  const post = findPost(req);
  if (!post) return res.status(404).json({ error: "Post not found" });

  if (req.body["title"] !== undefined) post.title = req.body["title"];
  if (req.body["content"] !== undefined) post.content = req.body["content"];
  res.json(post);
});

// Delete a post (and its comments)
app.delete("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === id);
  if (index === -1) return res.status(404).json({ error: "Post not found" });

  posts.splice(index, 1);//remove that one element
  for (let i = comments.length - 1; i >= 0; i--) {
    if (comments[i].postId === id) comments.splice(i, 1);//delete post comments
  }
  res.status(204).end();//done nothing to send back
});

//  COMMENTS 

// Get all comments of a post
app.get("/posts/:id/comments", (req, res) => {
  const post = findPost(req);
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(comments.filter((c) => c.postId === post.id));
});

// Add a comment to a post
app.post("/posts/:id/comments", (req, res) => {
  const post = findPost(req);
  if (!post) return res.status(404).json({ error: "Post not found" });
  if (!req.body || !req.body["content"]) {
    return res.status(400).json({ error: "content is required" });
  }
  const comment = {
    id: nextCommentId++,
    postId: post.id,
    content: req.body["content"],
  };
  comments.push(comment);
  res.status(201).json(comment);// crated and send nex comment bas as jason
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
