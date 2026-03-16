const { Events, EmbedBuilder } = require('discord.js');

module.exports = {
	name: Events.MessageCreate,
	async execute(message) {
		if (!message.guild && message.author.id != '731443851604131870') {
			const bot_pn_channel = message.client.channels.cache.get('729248550969671694');

			if (message.attachments.first()) {
				const exampleEmbed = new EmbedBuilder()
					.setColor(0xff8800)
					.setAuthor({ name: message.author.globalName, iconURL: message.author.avatarURL() })
					.setDescription(` ${message.content}`)
					.setImage(message.attachments.first().url)
					.setTimestamp();

				bot_pn_channel.send({ content: `Hey <@&454339840872546304> \nPN von <@${message.author.id}>`, embeds: [exampleEmbed] });
			}
			else {
				const exampleEmbed = new EmbedBuilder()
					.setColor(0xff8800)
					.setAuthor({ name: message.author.globalName, iconURL: message.author.avatarURL() })
					.setDescription(`${message.content} `)
					.setTimestamp();

				bot_pn_channel.send({ content: `Hey <@&454339840872546304> \nPN von <@${message.author.id}>`, embeds: [exampleEmbed] });
			}


		}
		else if (message.channelId == '729248550969671694' && message.reference && message.author.id != '731443851604131870') {
			message.channel.messages.fetch(message.reference.messageId)
				.then(ref => ref.mentions.members.first().send(message.content))
				.catch(console.error);
		}
		else if (message.mentions.users.has('731443851604131870') && message.author.id != '731443851604131870') {
			const bot_pn_channel = message.client.channels.cache.get('729248550969671694');
			if (message.attachments.first()) {
				const exampleEmbed = new EmbedBuilder()
					.setColor(0xff8800)
					.setAuthor({ name: message.author.globalName, iconURL: message.author.avatarURL() })
					.setDescription(` ${message.content}`)
					.setImage(message.attachments.first().url)
					.setTimestamp();

				bot_pn_channel.send({ content: `Hey <@&454339840872546304> \nPing von <@${message.author.id}>\n${message.url}`, embeds: [exampleEmbed] });
			}
			else {
				const exampleEmbed = new EmbedBuilder()
					.setColor(0xff8800)
					.setAuthor({ name: message.author.globalName, iconURL: message.author.avatarURL() })
					.setDescription(`${message.content} `)
					.setTimestamp();

				bot_pn_channel.send({ content: `Hey <@&454339840872546304> \nPing von <@${message.author.id}>\n${message.url}`, embeds: [exampleEmbed] });
			}
		}
		else if (message.channelId == '814089845718122497' || message.channelId == '1002528891660931102') {

			// Reagiere mit Emojis
			await Promise.all([
				message.react('<:Hauge_1_haugePlus:704564415898452018>').catch(console.error),
				message.react('<:Hauge_1_haugeNeutral:1003974435713339424>').catch(console.error),
				message.react('<:Hauge_1_haugeMinus:704564415902646282> ').catch(console.error),
			]);

		}
	},
};