-- Reference initial schema for TrueSocial Studio (MySQL / TiDB)
CREATE TABLE IF NOT EXISTS `Campaigns` (
  `id` INT PRIMARY KEY,
  `slug` VARCHAR(80) UNIQUE,
  `name` VARCHAR(100),
  `category` VARCHAR(40),
  `tone` VARCHAR(30),
  `color` VARCHAR(7),
  `subtitle` VARCHAR(200),
  `summary` TEXT,
  `tags` JSON,
  `createdAt` DATETIME NOT NULL,
  `updatedAt` DATETIME NOT NULL
);

CREATE TABLE IF NOT EXISTS `Services` (
  `id` INT PRIMARY KEY,
  `name` VARCHAR(100),
  `category` VARCHAR(40),
  `summary` TEXT,
  `deliverables` JSON,
  `createdAt` DATETIME NOT NULL,
  `updatedAt` DATETIME NOT NULL
);

CREATE TABLE IF NOT EXISTS `Channels` (
  `id` INT PRIMARY KEY,
  `name` VARCHAR(100),
  `hint` VARCHAR(200),
  `createdAt` DATETIME NOT NULL,
  `updatedAt` DATETIME NOT NULL
);

CREATE TABLE IF NOT EXISTS `Notes` (
  `id` INT PRIMARY KEY,
  `slug` VARCHAR(80),
  `title` VARCHAR(100),
  `category` VARCHAR(40),
  `intro` VARCHAR(200),
  `body` JSON,
  `createdAt` DATETIME NOT NULL,
  `updatedAt` DATETIME NOT NULL
);

CREATE TABLE IF NOT EXISTS `Snapshots` (
  `id` CHAR(36) PRIMARY KEY,
  `alias` VARCHAR(32),
  `campaignId` INT,
  `mix` JSON,
  `total` INT,
  `activeChannels` INT,
  `consent` TINYINT(1),
  `createdAt` DATETIME NOT NULL,
  `updatedAt` DATETIME NOT NULL
);
