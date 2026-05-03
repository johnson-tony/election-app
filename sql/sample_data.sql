-- Sample Data for Election Management System
-- Use this to populate test data

-- ============================================
-- INSERT: Parties
-- ============================================
INSERT INTO parties (name, symbol, abbreviation) VALUES
('Dravida Munnetra Kazhagam', '🎵', 'DMK'),
('All India Anna Dravida Munnetra Kazhagam', '🌺', 'AIADMK'),
('Bharatiya Janata Party', '🔔', 'BJP'),
('Indian National Congress', '🙏', 'Congress'),
('Telugu Desam Party', '🌻', 'TDP'),
('Nationalist Congress Party', '🌙', 'NCP'),
('Samajwadi Party', '🐮', 'SP'),
('All India Trinamool Congress', '✋', 'TMC');

-- ============================================
-- INSERT: Elections
-- ============================================
INSERT INTO elections (name, state, year, type, status, start_date, end_date) VALUES
('Tamil Nadu Assembly Election 2024', 'Tamil Nadu', 2024, 'MLA', 'Live', '2024-05-01 00:00:00', '2024-05-09 23:59:59'),
('Karnataka Assembly Election 2024', 'Karnataka', 2024, 'MLA', 'Live', '2024-05-10 00:00:00', '2024-05-18 23:59:59'),
('Lok Sabha Election 2024', 'India', 2024, 'MP', 'Live', '2024-04-19 00:00:00', '2024-06-01 23:59:59'),
('Tamil Nadu Assembly Election 2021', 'Tamil Nadu', 2021, 'MLA', 'Past', '2021-03-27 00:00:00', '2021-04-06 23:59:59'),
('Maharashtra Assembly Election 2019', 'Maharashtra', 2019, 'MLA', 'Past', '2019-10-21 00:00:00', '2019-10-28 23:59:59');

-- ============================================
-- INSERT: Constituencies
-- ============================================
INSERT INTO constituencies (name, state, district, type, population) VALUES
('Chennai North', 'Tamil Nadu', 'Chennai', 'Parliament', 2500000),
('Chennai South', 'Tamil Nadu', 'Chennai', 'Parliament', 2400000),
('Coimbatore', 'Tamil Nadu', 'Coimbatore', 'Parliament', 2000000),
('Madurai', 'Tamil Nadu', 'Madurai', 'Parliament', 1800000),
('Trichy', 'Tamil Nadu', 'Tiruchirapalli', 'Parliament', 1600000),
('Bangalore South', 'Karnataka', 'Bengaluru', 'Parliament', 2800000),
('Whitefield', 'Karnataka', 'Bengaluru', 'Assembly', 1500000),
('Mysore', 'Karnataka', 'Mysore', 'Parliament', 1700000),
('Fort', 'Maharashtra', 'Mumbai', 'Assembly', 900000),
('Girgaon', 'Maharashtra', 'Mumbai', 'Assembly', 850000);

-- ============================================
-- INSERT: Election Constituencies (Link)
-- ============================================
INSERT INTO election_constituencies (election_id, constituency_id) VALUES
(1, 1), (1, 2), (1, 3), (1, 4), (1, 5),
(2, 6), (2, 7), (2, 8),
(3, 1), (3, 2), (3, 3), (3, 4), (3, 5), (3, 6), (3, 8);

-- ============================================
-- INSERT: Candidates
-- ============================================
INSERT INTO candidates (name, party_id, election_id, constituency_id, age, education) VALUES
-- Tamil Nadu Assembly 2024 - Chennai North
('Rajesh Kumar', 1, 1, 1, 45, 'B.Sc'),
('Priya Sharma', 2, 1, 1, 42, 'M.A'),
('Amit Patel', 3, 1, 1, 48, 'B.Com'),

-- Tamil Nadu Assembly 2024 - Chennai South
('Deepa Singh', 4, 1, 2, 39, 'Law'),
('Vikram Reddy', 5, 1, 2, 51, 'B.Tech'),

-- Karnataka Assembly 2024 - Bangalore South
('Sunil Kumar', 3, 2, 6, 44, 'B.Tech'),
('Kavya Nair', 1, 2, 6, 38, 'M.Sc'),

-- Karnataka Assembly 2024 - Whitefield
('Arjun Verma', 2, 2, 7, 46, 'B.A'),
('Neha Gupta', 3, 2, 7, 41, 'B.Tech');

-- ============================================
-- INSERT: Admin Users
-- ============================================
INSERT INTO admin_users (name, email, password, role, is_active) VALUES
('Super Admin', 'admin@election.in', '$2y$10$hash_of_password', 'super_admin', TRUE),
('Election Officer', 'officer@election.in', '$2y$10$hash_of_password', 'admin', TRUE),
('Moderator', 'moderator@election.in', '$2y$10$hash_of_password', 'moderator', TRUE);

-- ============================================
-- INSERT: Sample Voters (Optional for testing)
-- ============================================
INSERT INTO voters (voter_id, name, age, state, constituency_id) VALUES
('VID001', 'John Doe', 35, 'Tamil Nadu', 1),
('VID002', 'Jane Smith', 28, 'Tamil Nadu', 1),
('VID003', 'Robert Brown', 42, 'Tamil Nadu', 2),
('VID004', 'Sarah Wilson', 31, 'Karnataka', 6),
('VID005', 'Michael Johnson', 38, 'Karnataka', 6);
