CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    email TEXT NOT NULL,
    password TEXT NOT NULL,
    theme TEXT DEFAULT 'Dark' CHECK (theme IN ('Light', 'Dark')),
    created_at DATETIME
);

CREATE TABLE assignments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    class TEXT NOT NULL,
    dueDate DATETIME,
    visibility TEXT DEFAULT 'Private' CHECK (visibility IN ('Private', 'In-progress')),
    status TEXT DEFAULT 'Not started' CHECK (status IN ('Not started', 'In-progress', 'Completed')),
    created_at DATETIME,

    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE folders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    visibility TEXT DEFAULT 'Private' CHECK (visibility IN ('Private', 'Public')),
    created_at DATETIME,

    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE folder_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    assignment_id INT,
    folder_id INT,

    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (assignment_id) REFERENCES assignments(id),
    FOREIGN KEY (folder_id) REFERENCES folders(id)
);
