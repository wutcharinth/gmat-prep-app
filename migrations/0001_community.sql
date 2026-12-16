CREATE TABLE posts (
 id INTEGER PRIMARY KEY,
 parent INTEGER REFERENCES posts(id),
 kind TEXT NOT NULL CHECK(kind IN ('question','feedback','reply')),
 lesson TEXT NOT NULL,
 author TEXT NOT NULL,
 body TEXT NOT NULL,
 created INTEGER NOT NULL DEFAULT (unixepoch()),
 hidden INTEGER NOT NULL DEFAULT 0,
 accepted INTEGER REFERENCES posts(id)
);
CREATE INDEX by_thread ON posts(parent, id DESC);
CREATE INDEX by_user ON posts(author, created);
CREATE TABLE reactions (
 post INTEGER REFERENCES posts(id),
 author TEXT NOT NULL,
 kind TEXT NOT NULL CHECK(kind IN ('vote','report')),
 PRIMARY KEY(post, kind, author)
);
