CREATE TABLE `channel_searches` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`channelId` varchar(255) NOT NULL,
	`channelName` varchar(255) NOT NULL,
	`channelUrl` text,
	`description` text,
	`subscriberCount` varchar(50),
	`videoCount` varchar(50),
	`viewCount` varchar(50),
	`profileImageUrl` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `channel_searches_id` PRIMARY KEY(`id`)
);
