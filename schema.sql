-- Bảng chức vụ/quyền hạn
CREATE TABLE roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    role_name VARCHAR(50) NOT NULL,
    description VARCHAR(255)
);

-- Bảng người dùng
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(20),
    position VARCHAR(50),
    role_id INT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    status ENUM('active', 'inactive') DEFAULT 'active',
    FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- Bảng cuộc họp
CREATE TABLE meetings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    start_time DATETIME NOT NULL,
    end_time DATETIME,
    location VARCHAR(255),
    host_id INT,
    created_by INT,
    status ENUM('upcoming', 'ongoing', 'finished') DEFAULT 'upcoming',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (host_id) REFERENCES users(id),
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Bảng thành phần dự họp
CREATE TABLE meeting_attendees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    meeting_id INT,
    user_id INT,
    invited BOOLEAN DEFAULT TRUE,
    attendance_status ENUM('confirmed', 'absent', 'pending') DEFAULT 'pending',
    receive_invite_at DATETIME,
    join_time DATETIME,
    FOREIGN KEY (meeting_id) REFERENCES meetings(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Bảng tài liệu cuộc họp
CREATE TABLE meeting_documents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    meeting_id INT,
    document_type VARCHAR(50),
    file_url VARCHAR(255),
    uploaded_by INT,
    uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (meeting_id) REFERENCES meetings(id),
    FOREIGN KEY (uploaded_by) REFERENCES users(id)
);

-- Bảng ý kiến/góp ý
CREATE TABLE comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    meeting_id INT,
    user_id INT,
    content TEXT,
    time DATETIME DEFAULT CURRENT_TIMESTAMP,
    position VARCHAR(50),
    status ENUM('visible', 'hidden') DEFAULT 'visible',
    FOREIGN KEY (meeting_id) REFERENCES meetings(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Bảng biểu quyết
CREATE TABLE votes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    meeting_id INT,
    user_id INT,
    vote_type ENUM('agree', 'disagree', 'other') NOT NULL,
    content VARCHAR(255),
    time DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (meeting_id) REFERENCES meetings(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Bảng biên bản cuộc họp
CREATE TABLE minutes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    meeting_id INT,
    content TEXT,
    created_by INT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    file_url VARCHAR(255),
    FOREIGN KEY (meeting_id) REFERENCES meetings(id),
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Bảng thông báo/lịch công tác
CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    content TEXT,
    user_id INT,
    target_role INT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    meeting_id INT,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (target_role) REFERENCES roles(id),
    FOREIGN KEY (meeting_id) REFERENCES meetings(id)
);