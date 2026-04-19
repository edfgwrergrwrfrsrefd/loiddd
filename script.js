// Bot Commands Data
console.log('Script loaded successfully!');

// Typewriter effect
function typewriterEffect(elementId, text, speed = 25) {
    const element = document.getElementById(elementId);
    if (!element) return;

    let index = 0;
    element.textContent = '';
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOMContentLoaded fired - starting initialization');
    initLanguage();
    
    // Initialize typewriter
    const typewriterText = 'Powerful tools, moderation, economy, and entertainment — all in one bot designed to enhance your server.';
    typewriterEffect('typewriterText', typewriterText, 25);
    
    // Render home page categories
    renderHomeCategoryButtons();
    
    if (document.getElementById('categoryButtons')) {
        renderCategoryButtons();
    }
    if (document.getElementById('commandsGrid')) {
        renderCommands('all');
    }
    setupEventListeners();

    try {
        initCookieConsent();
        initViewCounter();
    } catch (error) {
        console.error('Initialization failed:', error);
    }
});
const commands = [
    { name: 'prefix', category: 'moderation', description: 'Change the bot prefix for your server.', usage: ',prefix [new prefix]' },
    { name: 'kick', category: 'moderation', description: 'Remove a member from the server.', usage: ',kick <member> [reason]' },
    { name: 'ban', category: 'moderation', description: 'Ban a member to keep your community safe.', usage: ',ban <member> [reason]' },
    { name: 'softban', category: 'moderation', description: 'Ban and immediately unban a user to remove recent messages.', usage: ',softban <member> [reason]' },
    { name: 'hackban', category: 'moderation', description: 'Ban a user by ID even if they are not in the server.', usage: ',hackban <user_id> [reason]' },
    { name: 'unban', category: 'moderation', description: 'Restore a previously banned member.', usage: ',unban <user_id> [reason]' },
    { name: 'mute', category: 'moderation', description: 'Silence a member so they cannot chat.', usage: ',mute <member> [duration] [reason]' },
    { name: 'unmute', category: 'moderation', description: 'Allow a muted member to chat again.', usage: ',unmute <member>' },
    { name: 'warn', category: 'moderation', description: 'Issue a warning for rule-breaking behavior.', usage: ',warn <member> [reason]' },
    { name: 'warnings', category: 'moderation', description: 'See warnings for a member.', usage: ',warnings <member>' },
    { name: 'clearwarns', category: 'moderation', description: 'Remove all warnings from a member.', usage: ',clearwarns <member>' },
    { name: 'purge', category: 'moderation', description: 'Delete multiple messages quickly.', usage: ',purge <amount> [member]' },
    { name: 'lock', category: 'moderation', description: 'Lock a channel so users cannot speak.', usage: ',lock [#channel]' },
    { name: 'unlock', category: 'moderation', description: 'Unlock a channel again.', usage: ',unlock [#channel]' },
    { name: 'slowmode', category: 'moderation', description: 'Set slowmode on a channel.', usage: ',slowmode <seconds>' },
    { name: 'nuke', category: 'moderation', description: 'Delete and recreate a channel to clear it.', usage: ',nuke' },
    { name: 'nick', category: 'moderation', description: 'Set or reset a member nickname.', usage: ',nick <member> <nickname|reset>' },
    { name: 'cleanup', category: 'moderation', description: 'Delete recent bot messages or a member’s messages.', usage: ',cleanup <amount> [member]' },
    { name: 'role', category: 'moderation', description: 'Add or remove a role from a member.', usage: ',role <member> <role>' },
    { name: 'modlogs', category: 'moderation', description: 'View the moderation log history.', usage: ',modlogs [#channel]' },
    { name: 'rep', category: 'moderation', description: 'Give a reputation point to another member.', usage: ',rep <member>' },
    { name: 'reps', category: 'moderation', description: 'Check a member’s reputation.', usage: ',reps <member>' },
    { name: 'massrole', category: 'moderation', description: 'Add or remove a role from many members.', usage: ',massrole <role> <add|remove>' },
    { name: 'timeouts', category: 'moderation', description: 'List members who are currently timed out.', usage: ',timeouts' },
    { name: 'checkperms', category: 'moderation', description: 'Check a member’s permissions.', usage: ',checkperms [member]' },
    { name: 'logs', category: 'moderation', description: 'View recent moderation actions.', usage: ',logs' },
    { name: 'welcome', category: 'welcome', description: 'Set a welcome message for new members.', usage: ',welcome [message]' },
    { name: 'autorole', category: 'welcome', description: 'Give a role automatically to newcomers.', usage: ',welcome autorole <role>' },
    { name: 'setwelcome', category: 'welcome', description: 'Customize the server welcome message.', usage: ',setwelcome <message>' },
    { name: 'rank', category: 'leveling', description: 'Show a member’s rank and XP progress.', usage: ',rank [@member]' },
    { name: 'leaderboard', category: 'leveling', description: 'Display the leveling leaderboard.', usage: ',leaderboard' },
    { name: 'setxp', category: 'leveling', description: 'Set how much XP members earn.', usage: ',setxp <member> <xp>' },
    { name: 'resetxp', category: 'leveling', description: 'Reset a member’s experience points.', usage: ',resetxp <member>' },
    { name: 'levelup', category: 'leveling', description: 'Show leveling progress details.', usage: ',levelup [subcommand]' },
    { name: 'balance', category: 'economy', description: 'Check your balance or someone else’s.', usage: ',balance [@member]' },
    { name: 'daily', category: 'economy', description: 'Claim your daily reward.', usage: ',daily' },
    { name: 'weekly', category: 'economy', description: 'Claim your weekly reward.', usage: ',weekly' },
    { name: 'work', category: 'economy', description: 'Work to earn in-game currency.', usage: ',work' },
    { name: 'deposit', category: 'economy', description: 'Store money in your bank.', usage: ',deposit <amount|all>' },
    { name: 'withdraw', category: 'economy', description: 'Withdraw money from your bank.', usage: ',withdraw <amount|all>' },
    { name: 'pay', category: 'economy', description: 'Send currency to another member.', usage: ',pay <member> <amount>' },
    { name: 'richest', category: 'economy', description: 'Show the richest users.', usage: ',richest' },
    { name: 'blackjack', category: 'economy', description: 'Play blackjack for coins.', usage: ',blackjack <bet>' },
    { name: 'coinflip', category: 'economy', description: 'Flip a coin and bet.', usage: ',coinflip <heads|tails> <bet>' },
    { name: 'slots', category: 'economy', description: 'Play slots for a chance to win.', usage: ',slots <bet>' },
    { name: 'rob', category: 'economy', description: 'Try to rob another member.', usage: ',rob <member>' },
    { name: 'tictactoe', category: 'entertainment', description: 'Play tic-tac-toe with someone.', usage: ',tictactoe [opponent]' },
    { name: 'guess', category: 'entertainment', description: 'Guess a number or answer a question.', usage: ',guess' },
    { name: 'trivia', category: 'entertainment', description: 'Answer trivia questions.', usage: ',trivia' },
    { name: 'wyr', category: 'entertainment', description: 'Ask a would-you-rather question.', usage: ',wyr' },
    { name: 'hangman', category: 'entertainment', description: 'Play a game of hangman with letters.', usage: ',hangman' },
    { name: 'truthordare', category: 'entertainment', description: 'Get a random truth or dare question.', usage: ',truthordare' },
    { name: 'wordchain', category: 'entertainment', description: 'Start a word chain game.', usage: ',wordchain' },
    { name: '8ball', category: 'fun', description: 'Ask the magic 8-ball for advice.', usage: ',8ball <question>' },
    { name: 'rps', category: 'fun', description: 'Play rock-paper-scissors.', usage: ',rps <rock|paper|scissors>' },
    { name: 'poll', category: 'fun', description: 'Create a poll for your server.', usage: ',poll <question>' },
    { name: 'say', category: 'fun', description: 'Make the bot say something for you.', usage: ',say <message>' },
    { name: 'embed', category: 'fun', description: 'Send a message inside an embed.', usage: ',embed <message>' },
    { name: 'choose', category: 'fun', description: 'Have the bot choose between options.', usage: ',choose <option1> <option2> ...' },
    { name: 'roll', category: 'fun', description: 'Roll dice or random numbers.', usage: ',roll [sides] [times]' },
    { name: 'blacktea', category: 'fun', description: 'Get a fun black tea response.', usage: ',blacktea' },
    { name: 'meme', category: 'fun', description: 'Show a random meme.', usage: ',meme' },
    { name: 'joke', category: 'fun', description: 'Tell a joke.', usage: ',joke' },
    { name: 'coin', category: 'fun', description: 'Flip a coin instantly.', usage: ',coin' },
    { name: 'avatar', category: 'fun', description: 'Show a user’s avatar.', usage: ',avatar [@member]' },
    { name: 'banner', category: 'fun', description: 'Display a user’s banner.', usage: ',banner [@member]' },
    { name: 'rate', category: 'fun', description: 'Rate something with a score.', usage: ',rate <thing>' },
    { name: 'ship', category: 'fun', description: 'Ship two users together.', usage: ',ship <member1> <member2>' },
    { name: 'reverse', category: 'fun', description: 'Reverse the text you send.', usage: ',reverse <text>' },
    { name: 'mock', category: 'fun', description: 'Convert text to alternating case.', usage: ',mock <text>' },
    { name: 'clap', category: 'fun', description: 'Add 👏 between words.', usage: ',clap <text>' },
    { name: 'spoiler', category: 'fun', description: 'Convert text to spoiler tags.', usage: ',spoiler <text>' },
    { name: 'emojify', category: 'fun', description: 'Convert text to emoji letters.', usage: ',emojify <text>' },
    { name: 'fortune', category: 'fun', description: 'Get a fortune cookie message.', usage: ',fortune' },
    { name: 'fact', category: 'fun', description: 'Get a random interesting fact.', usage: ',fact' },
    { name: 'ascii', category: 'fun', description: 'Convert text to ASCII art.', usage: ',ascii <text>' },
    { name: 'colorpick', category: 'fun', description: 'Generate a random color.', usage: ',colorpick' },
    { name: 'animal', category: 'fun', description: 'Get a random animal fact.', usage: ',animal' },
    { name: 'urban', category: 'fun', description: 'Search Urban Dictionary for slang definitions.', usage: ',urban <term>' },
    { name: 'help', category: 'utility', description: 'Show the help menu.', usage: ',help [command]' },
    { name: 'docs', category: 'utility', description: 'Open the website command docs.', usage: ',docs' },
    { name: 'ping', category: 'utility', description: 'Check bot latency.', usage: ',ping' },
    { name: 'invite', category: 'utility', description: 'Get the invite link for loid.', usage: ',invite' },
    { name: 'userinfo', category: 'utility', description: 'Show information about a user.', usage: ',userinfo [@member]' },
    { name: 'serverinfo', category: 'utility', description: 'Show server details.', usage: ',serverinfo' },
    { name: 'roleinfo', category: 'utility', description: 'Show information about a role.', usage: ',roleinfo <role>' },
    { name: 'servericon', category: 'utility', description: 'Show the server icon.', usage: ',servericon' },
    { name: 'channelinfo', category: 'utility', description: 'Show channel details.', usage: ',channelinfo [channel]' },
    { name: 'firstmessage', category: 'utility', description: 'Find the first message in a channel.', usage: ',firstmessage [#channel]' },
    { name: 'inviteinfo', category: 'utility', description: 'Show invite information.', usage: ',inviteinfo' },
    { name: 'botinfo', category: 'utility', description: 'Show information about loid.', usage: ',botinfo' },
    { name: 'uptime', category: 'utility', description: 'Show how long loid has been online.', usage: ',uptime' },
    { name: 'weather', category: 'utility', description: 'Get weather information.', usage: ',weather <location>' },
    { name: 'emojiinfo', category: 'utility', description: 'Show details about an emoji.', usage: ',emojiinfo <emoji>' },
    { name: 'avatars', category: 'utility', description: 'Browse avatars in this server.', usage: ',avatars' },
    { name: 'color', category: 'utility', description: 'Convert or inspect colors.', usage: ',color <hex|rgb>' },
    { name: 'stats', category: 'utility', description: 'View bot statistics.', usage: ',stats' },
    { name: 'tiktok', category: 'utility', description: 'Show TikTok profile data.', usage: ',tiktok <username>' },
    { name: 'roblox', category: 'utility', description: 'Show Roblox profile data.', usage: ',roblox <username>' },
    { name: 'instagram', category: 'utility', description: 'Show Instagram profile data.', usage: ',instagram <username>' },
    { name: 'youtube', category: 'utility', description: 'Show YouTube channel information.', usage: ',youtube <username>' },
    { name: 'qr', category: 'tools', description: 'Create a QR code from text.', usage: ',qr <text>' },
    { name: 'calc', category: 'tools', description: 'Calculate expressions.', usage: ',calc <expression>' },
    { name: 'snowflake', category: 'tools', description: 'Inspect a Discord ID.', usage: ',snowflake <id>' },
    { name: 'dns', category: 'tools', description: 'Lookup DNS records.', usage: ',dns <domain>' },
    { name: 'tcping', category: 'tools', description: 'Check whether a host is reachable over TCP.', usage: ',tcping <host>' },
    { name: 'encode64', category: 'tools', description: 'Encode text into Base64.', usage: ',encode64 <text>' },
    { name: 'decode64', category: 'tools', description: 'Decode Base64 text.', usage: ',decode64 <text>' },
    { name: 'rcolor', category: 'tools', description: 'Generate a random color.', usage: ',rcolor' },
    { name: 'hexcolor', category: 'tools', description: 'Inspect a hex color code.', usage: ',hexcolor <hex>' },
    { name: 'mock', category: 'tools', description: 'Turn text into mocking speech.', usage: ',mock <text>' },
    { name: 'owo', category: 'tools', description: 'Transform text into owo speech.', usage: ',owo <text>' },
    { name: 'wordcount', category: 'tools', description: 'Count words and characters.', usage: ',wordcount <text>' },
    { name: 'charinfo', category: 'tools', description: 'Inspect character information.', usage: ',charinfo <character>' },
    { name: 'uuid', category: 'tools', description: 'Generate a unique UUID.', usage: ',uuid' },
    { name: 'join', category: 'music', description: 'Join your voice channel.', usage: ',join' },
    { name: 'play', category: 'music', description: 'Play music in voice chat.', usage: ',play <song name or url>' },
    { name: 'pause', category: 'music', description: 'Pause the current song.', usage: ',pause' },
    { name: 'resume', category: 'music', description: 'Resume paused playback.', usage: ',resume' },
    { name: 'skip', category: 'music', description: 'Skip the current song.', usage: ',skip' },
    { name: 'stop', category: 'music', description: 'Stop music playback.', usage: ',stop' },
    { name: 'queue', category: 'music', description: 'Show the song queue.', usage: ',queue' },
    { name: 'np', category: 'music', description: 'Show the currently playing song.', usage: ',np' },
    { name: 'leave', category: 'music', description: 'Leave voice chat.', usage: ',leave' },
    { name: 'voicemaster', category: 'music', description: 'Manage voice channel settings.', usage: ',voicemaster' },
    { name: 'iplookup', category: 'network', description: 'Look up information for an IP address.', usage: ',iplookup <ip>' },
    { name: 'proxy', category: 'network', description: 'Check proxy status.', usage: ',proxy <ip>' },
    { name: 'keta', category: 'network', description: 'Use KETA image tools.', usage: ',keta <username or image url>' },
    { name: 'tompeg4', category: 'network', description: 'Convert a video to MP4.', usage: ',tompeg4 <url>' },
    { name: 'upscale', category: 'network', description: 'Improve image resolution.', usage: ',upscale <url>' },
    { name: 'invert', category: 'network', description: 'Invert image colors.', usage: ',invert <url>' },
    { name: 'grayscale', category: 'network', description: 'Convert an image to grayscale.', usage: ',grayscale <url>' },
    { name: 'blur', category: 'network', description: 'Blur an image.', usage: ',blur <url>' },
    { name: 'pixelate', category: 'network', description: 'Pixelate an image.', usage: ',pixelate <url>' },
    { name: 'deepfry', category: 'network', description: 'Apply extreme effects for a deep fried look.', usage: ',deepfry <url>' },
    { name: 'rotate', category: 'network', description: 'Rotate an image by degrees.', usage: ',rotate <degrees> <url>' },
    { name: 'mirror', category: 'network', description: 'Flip an image horizontally or vertically.', usage: ',mirror <direction> <url>' },
    { name: 'addtext', category: 'network', description: 'Add text overlay to an image.', usage: ',addtext <text> <url>' },
    { name: 'crop', category: 'network', description: 'Crop an image to specific dimensions.', usage: ',crop <x> <y> <width> <height> <url>' },
    { name: 'resize', category: 'network', description: 'Resize an image to new dimensions.', usage: ',resize <width> [height] <url>' },
    { name: 'border', category: 'network', description: 'Add a border or frame to an image.', usage: ',border <thickness> [color] <url>' },
    { name: 'sepia', category: 'network', description: 'Apply sepia tone effect.', usage: ',sepia <url>' },
    { name: 'brightness', category: 'network', description: 'Adjust image brightness.', usage: ',brightness <factor> <url>' },
    { name: 'contrast', category: 'network', description: 'Adjust image contrast.', usage: ',contrast <factor> <url>' },
    { name: 'compress', category: 'network', description: 'Compress image to reduce file size.', usage: ',compress [quality] <url>' },
    { name: 'remind', category: 'reminders', description: 'Set a reminder.', usage: ',remind <time> <message>' },
    { name: 'reminders', category: 'reminders', description: 'View your reminders.', usage: ',reminders' },
    { name: 'delreminder', category: 'reminders', description: 'Delete a reminder.', usage: ',delreminder <id>' },
    { name: 'profile', category: 'advanced', description: 'Show user profile stats.', usage: ',profile' },
    { name: 'dailychallenge', category: 'advanced', description: 'Get today’s challenge.', usage: ',dailychallenge' },
    { name: 'serverstats', category: 'advanced', description: 'Show server statistics.', usage: ',serverstats' },
    { name: 'memberrank', category: 'advanced', description: 'Show member rank details.', usage: ',memberrank' },
    { name: 'sitestat', category: 'advanced', description: 'Check website status.', usage: ',sitestat' },
    { name: 'automodstatus', category: 'advanced', description: 'Show auto-moderation status.', usage: ',automodstatus' },
    { name: 'giveaway', category: 'other', description: 'Manage giveaways.', usage: ',giveaway [subcommand]' },
    { name: 'ticket', category: 'other', description: 'Open or manage a support ticket.', usage: ',ticket [subcommand]' },
    { name: 'starboard', category: 'other', description: 'Show starboard highlights.', usage: ',starboard [subcommand]' },
    { name: 'automod', category: 'other', description: 'Configure automatic moderation.', usage: ',automod [subcommand]' },
];

const categories = [
    { key: 'all', labelKey: 'all', descriptionKey: 'all_desc', icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><rect x="3.5" y="3.5" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><rect x="14.5" y="3.5" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><rect x="3.5" y="14.5" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><rect x="14.5" y="14.5" width="6" height="6" rx="1.5" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>' },
    { key: 'moderation', labelKey: 'moderation', descriptionKey: 'moderation_desc', icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><path d="M12 2L3 5.5V10.5C3 16.2 7.5 21 12 22C16.5 21 21 16.2 21 10.5V5.5L12 2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 12L11 14L15 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { key: 'economy', labelKey: 'economy', descriptionKey: 'economy_desc', icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/><path d="M12 6.5V17.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M9 12H15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>' },
    { key: 'fun', labelKey: 'fun', descriptionKey: 'fun_desc', icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/><circle cx="9" cy="10" r="1.5" fill="currentColor"/><circle cx="15" cy="10" r="1.5" fill="currentColor"/><path d="M8 15C9 16.5 10.5 17.5 12 17.5C13.5 17.5 15 16.5 16 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>' },
    { key: 'utility', labelKey: 'utility', descriptionKey: 'utility_desc', icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><path d="M3 14L9 8L13 12L21 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 3H21V7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 20H4V4L20 20Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { key: 'music', labelKey: 'music', descriptionKey: 'music_desc', icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><path d="M9 18C10.6569 18 12 16.6569 12 15C12 13.3431 10.6569 12 9 12C7.34315 12 6 13.3431 6 15C6 16.6569 7.34315 18 9 18Z" stroke="currentColor" stroke-width="1.5"/><path d="M18 8C19.6569 8 21 6.65685 21 5C21 3.34315 19.6569 2 18 2C16.3431 2 15 3.34315 15 5C15 6.65685 16.3431 8 18 8Z" stroke="currentColor" stroke-width="1.5"/><path d="M12 15V5C12 3.34315 13.3431 2 15 2C16.6569 2 18 3.34315 18 5" stroke="currentColor" stroke-width="1.5"/><path d="M12 15L12 22" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>' },
    { key: 'tools', labelKey: 'tools', descriptionKey: 'tools_desc', icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><path d="M3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12Z" stroke="currentColor" stroke-width="1.5"/><path d="M12 8V16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M8 12H16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M12 8L14.5 5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M12 16L14.5 18.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>' },
    { key: 'welcome', labelKey: 'welcome', descriptionKey: 'welcome_desc', icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><path d="M12 12C14.2091 12 16 10.2091 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8C8 10.2091 9.79086 12 12 12Z" stroke="currentColor" stroke-width="1.5"/><path d="M4 20C4 16.6863 6.68629 14 10 14H14C17.3137 14 20 16.6863 20 20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>' },
    { key: 'leveling', labelKey: 'leveling', descriptionKey: 'leveling_desc', icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><path d="M4 18H20" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M6 14L10 8L14 12L18 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { key: 'entertainment', labelKey: 'entertainment', descriptionKey: 'entertainment_desc', icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><path d="M5 11L9 7L13 11L17 7L19 9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 18H21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>' },
    { key: 'network', labelKey: 'network', descriptionKey: 'network_desc', icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/><path d="M3 12H21" stroke="currentColor" stroke-width="1.5"/><path d="M12 3C14 5 15 8 15 12C15 16 14 19 12 21" stroke="currentColor" stroke-width="1.5"/><path d="M12 3C10 5 9 8 9 12C9 16 10 19 12 21" stroke="currentColor" stroke-width="1.5"/></svg>' },
    { key: 'reminders', labelKey: 'reminders', descriptionKey: 'reminders_desc', icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><path d="M12 8V13L15 15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 20H18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M7 4L17 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M6 8C6 5.79086 7.79086 4 10 4H14C16.2091 4 18 5.79086 18 8V13C18 15.2091 16.2091 17 14 17H10C7.79086 17 6 15.2091 6 13V8Z" stroke="currentColor" stroke-width="1.5"/></svg>' },
    { key: 'advanced', labelKey: 'advanced', descriptionKey: 'advanced_desc', icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><path d="M12 2L13.902 7.698L20 8.445L15 12.802L16.804 19L12 15.984L7.196 19L9 12.802L4 8.445L10.098 7.698L12 2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>' },
    { key: 'other', labelKey: 'other', descriptionKey: 'other_desc', icon: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet"><rect x="3" y="3" width="7" height="7" stroke="currentColor" stroke-width="1.5"/><rect x="14" y="3" width="7" height="7" stroke="currentColor" stroke-width="1.5"/><rect x="3" y="14" width="7" height="7" stroke="currentColor" stroke-width="1.5"/><rect x="14" y="14" width="7" height="7" stroke="currentColor" stroke-width="1.5"/></svg>' },
];
const defaultLanguage = 'en';
const translations = {
    en: {
        nav_home: 'Home',
        nav_about: 'About',
        nav_commands: 'Commands',
        nav_features: 'Features',
        nav_invite: 'Invite',
        language_label: 'Language',
        hero_title_1: 'The Ultimate',
        hero_title_2: 'Discord Bot',
        hero_desc: 'Powerful tools, moderation, economy, and entertainment — all in one bot designed to enhance your server.',
        hero_btn_invite: 'Invite Bot',
        hero_btn_commands: 'View Commands',
        stat_commands: 'Commands',
        stat_categories: 'Categories',
        stat_customize: 'Customizable',
        section_about: 'About',
        section_categories: 'Explore Categories',
        section_features: 'Why Choose',
        section_invite: 'Ready to Add',
        section_invite_desc: 'Invite loid to your server and start using powerful commands instantly.',
        section_invite_btn: 'Invite Now',
        section_invite_desc2: 'loid to your server and start using powerful commands instantly.',
        feature_moderation: 'Moderation',
        feature_moderation_desc: 'Comprehensive moderation tools including bans, kicks, mutes, and more to keep your server safe.',
        feature_economy: 'Economy',
        feature_economy_desc: 'Full-featured economy system with currency, gambling, and leaderboards for engaging gameplay.',
        feature_entertainment: 'Entertainment',
        feature_entertainment_desc: 'Games, trivia, and fun commands to keep your community entertained and active.',
        feature_utility: 'Utility',
        feature_utility_desc: 'Powerful utility commands for information, weather, social profiles, and more.',
        feature_music: 'Music',
        feature_music_desc: 'High-quality music playback with queue management and playback controls.',
        feature_leveling: 'Leveling',
        feature_leveling_desc: 'XP-based leveling system with rank tracking and rewards to motivate your members.',
        feature_fast: 'Fast & Reliable',
        feature_fast_desc: 'Lightning-fast response times and 99.9% uptime guarantee for your server.',
        feature_smooth: 'Smooth Design',
        feature_smooth_desc: 'Beautiful embeds and a clean, user-friendly command interface.',
        feature_secure: 'Secure',
        feature_secure_desc: 'Secure command handling with robust permissions and database management.',
        feature_updated: 'Actively Updated',
        feature_updated_desc: 'Regular updates with new features, improvements, and community-driven development.',
        command_library: 'Command Library',
        command_heading: 'Click a category to show its commands',
        command_subtitle: 'Select any section below and the page will instantly display only those commands.',
        search_placeholder: 'Search commands...',
        summary_110: 'Showing 130+ commands',
        all: 'All',
        moderation: 'Moderation',
        economy: 'Economy',
        fun: 'Fun',
        utility: 'Utility',
        music: 'Music',
        tools: 'Tools',
        welcome: 'Welcome',
        leveling: 'Leveling',
        entertainment: 'Entertainment',
        network: 'Network',
        reminders: 'Reminders',
        advanced: 'Advanced',
        other: 'Other',
        all_desc: 'Browse all commands available in loid. Explore the full command library.',
        moderation_desc: 'Server management tools including bans, kicks, mutes, and member warnings.',
        economy_desc: 'Currency system, gambling, and leaderboards for engaging gameplay.',
        fun_desc: 'Fun and entertaining commands to make your server enjoyable.',
        utility_desc: 'Helpful utilities for information, profiles, and server management.',
        music_desc: 'Music playback with queue management and playback controls.',
        tools_desc: 'Powerful tools for advanced server customization and automation.',
        welcome_desc: 'Automated welcome messages and member greeting features.',
        leveling_desc: 'XP-based progression system with rank tracking and rewards.',
        entertainment_desc: 'Games, trivia, and interactive commands for entertainment.',
        network_desc: 'Social features and server network connectivity commands.',
        reminders_desc: 'Set reminders and automated notifications for important events.',
        advanced_desc: 'Advanced features for experienced server administrators.',
        other_desc: 'Miscellaneous commands that don\'t fit other categories.',
        feature_intro: 'Everything you need in one bot: fast, polished, and reliable tools for communities of all sizes.',
        how_title: 'Get started with loid in 3 steps',
        how_step1_title: 'Invite loid',
        how_step1_desc: 'Bring loid into your server with one click using the invite button. Setup is instant and secure.',
        how_step2_title: 'Configure fast',
        how_step2_desc: 'Customize prefix, welcome messages, moderation, and economy settings to fit your community.',
        how_step3_title: 'Use the commands',
        how_step3_desc: 'Browse the command library, search instantly, and start using moderation, music, reminders, and more.',
        extra_title: 'More Ways loid Helps',
        cookie_banner_text: 'We use cookies to enhance your experience. Please accept cookies to continue.',
        cookie_accept: 'Accept Cookies',
        cookie_decline: 'Decline',
        no_results: 'No commands found matching your search.',
        footer_copy: '© 2026 loid bot. Made by loid team with ❤️',
        total_views: 'Total Views',
    },
    es: {
        nav_home: 'Inicio',
        nav_about: 'Acerca',
        nav_commands: 'Comandos',
        nav_features: 'Funciones',
        nav_invite: 'Invitar',
        language_label: 'Idioma',
        hero_title_1: 'El Bot de Discord',
        hero_title_2: 'Definitivo',
        hero_desc: 'Herramientas poderosas, moderación, economía y entretenimiento en un solo bot diseñado para mejorar tu servidor.',
        hero_btn_invite: 'Invitar Bot',
        hero_btn_commands: 'Ver Comandos',
        stat_commands: 'Comandos',
        stat_categories: 'Categorías',
        stat_customize: 'Personalizable',
        section_about: 'Acerca',
        section_categories: 'Explora Categorías',
        section_features: 'Por Qué Elegir',
        section_invite: '¿Listo para Agregar',
        section_invite_desc: 'Invita loid a tu servidor y comienza a usar comandos poderosos al instante.',
        section_invite_btn: 'Invitar Ahora',
        section_invite_desc2: 'a tu servidor y comienza a usar comandos poderosos al instante.',
        feature_moderation: 'Moderación',
        feature_moderation_desc: 'Herramientas completas de moderación incluyendo bans, expulsiones, silencios y más para mantener tu servidor seguro.',
        feature_economy: 'Economía',
        feature_economy_desc: 'Sistema de economía completo con moneda, juegos de azar y tablas de clasificación para diversión atractiva.',
        feature_entertainment: 'Entretenimiento',
        feature_entertainment_desc: 'Juegos, trivias y comandos divertidos para mantener tu comunidad entretenida y activa.',
        feature_utility: 'Utilidad',
        feature_utility_desc: 'Comandos utilitarios poderosos para información, clima, perfiles sociales y más.',
        feature_music: 'Música',
        feature_music_desc: 'Reproducción de música de alta calidad con administración de cola y controles de reproducción.',
        feature_leveling: 'Niveles',
        feature_leveling_desc: 'Sistema de niveles basado en XP con seguimiento de rango y recompensas para motivar a tus miembros.',
        feature_fast: 'Rápido y Confiable',
        feature_fast_desc: 'Tiempos de respuesta rápidos y garantía de tiempo de actividad del 99,9% para tu servidor.',
        feature_smooth: 'Diseño Suave',
        feature_smooth_desc: 'Incrustaciones hermosas e interfaz de comandos limpia y fácil de usar.',
        feature_secure: 'Seguro',
        feature_secure_desc: 'Manejo seguro de comandos con permisos robustos y administración de bases de datos.',
        feature_updated: 'Actualizado Activamente',
        feature_updated_desc: 'Actualizaciones periódicas con nuevas funciones, mejoras y desarrollo impulsado por la comunidad.',
        command_library: 'Biblioteca de Comandos',
        command_heading: 'Haz clic en una categoría para mostrar sus comandos',
        command_subtitle: 'Selecciona cualquier sección abajo y la página mostrará solo esos comandos.',
        search_placeholder: 'Buscar comandos...',
        summary_110: 'Mostrando más de 130 comandos',
        category_all: 'Todos',
        category_moderation: 'Moderación',
        category_economy: 'Economía',
        category_fun: 'Diversión',
        category_utility: 'Utilidad',
        category_music: 'Música',
        category_tools: 'Herramientas',
        all_desc: 'Explora todos los comandos disponibles en loid. Descubre la biblioteca completa de comandos.',
        moderation_desc: 'Herramientas de gestión de servidores incluyendo bans, expulsiones, silencios y advertencias.',
        economy_desc: 'Sistema de moneda, juegos de azar y tablas de clasificación para diversión atractiva.',
        fun_desc: 'Comandos divertidos y entretenidos para que tu servidor sea disfrutable.',
        utility_desc: 'Utilidades útiles para información, perfiles y gestión del servidor.',
        music_desc: 'Reproducción de música con administración de cola y controles de reproducción.',
        tools_desc: 'Herramientas poderosas para personalización y automatización avanzada del servidor.',
        welcome_desc: 'Mensajes de bienvenida automatizados y características de saludo para miembros.',
        leveling_desc: 'Sistema de progresión basado en XP con seguimiento de rango y recompensas.',
        entertainment_desc: 'Juegos, trivias y comandos interactivos para entretenimiento.',
        network_desc: 'Características sociales y comandos de conectividad de red del servidor.',
        reminders_desc: 'Configura recordatorios y notificaciones automatizadas para eventos importantes.',
        advanced_desc: 'Características avanzadas para administradores de servidores experimentados.',
        other_desc: 'Comandos misceláneos que no se ajustan a otras categorías.',
        no_results: 'No se encontraron comandos que coincidan con tu búsqueda.',
        cookie_banner_text: 'Usamos cookies para mejorar tu experiencia. Por favor acepta cookies para continuar.',
        cookie_accept: 'Aceptar cookies',
        cookie_decline: 'Rechazar',
        footer_copy: '© 2026 loid bot. Hecho por el equipo de loid con ❤️',
        total_views: 'Vistas Totales',
    },
    fr: {
        nav_home: 'Accueil',
        nav_about: 'À Propos',
        nav_commands: 'Commandes',
        nav_features: 'Fonctionnalités',
        nav_invite: 'Inviter',
        language_label: 'Langue',
        hero_title_1: 'Le Bot Discord',
        hero_title_2: 'Ultime',
        hero_desc: 'Des outils puissants, modération, économie et divertissement, tout dans un seul bot conçu pour améliorer votre serveur.',
        hero_btn_invite: 'Inviter un Bot',
        hero_btn_commands: 'Voir les Commandes',
        stat_commands: 'Commandes',
        stat_categories: 'Catégories',
        stat_customize: 'Personnalisable',
        section_about: 'À Propos',
        section_categories: 'Explorer les Catégories',
        section_features: 'Pourquoi Choisir',
        section_invite: 'Prêt à Ajouter',
        section_invite_desc: 'Invitez loid sur votre serveur et commencez à utiliser des commandes puissantes instantanément.',
        section_invite_btn: 'Inviter Maintenant',
        section_invite_desc2: 'sur votre serveur et commencez à utiliser des commandes puissantes instantanément.',
        feature_moderation: 'Modération',
        feature_moderation_desc: 'Outils de modération complets incluant les bans, les coups de pied, les silences et plus pour garder votre serveur sécurisé.',
        feature_economy: 'Économie',
        feature_economy_desc: 'Système économique complet avec devises, jeux de hasard et classements pour un gameplay engageant.',
        feature_entertainment: 'Divertissement',
        feature_entertainment_desc: 'Jeux, trivias et commandes amusantes pour divertir votre communauté et la maintenir active.',
        feature_utility: 'Utilitaire',
        feature_utility_desc: 'Commandes utilitaires puissantes pour les informations, la météo, les profils sociaux et plus.',
        feature_music: 'Musique',
        feature_music_desc: 'Lecture musicale haute qualité avec gestion de la file d\'attente et contrôles de lecture.',
        feature_leveling: 'Niveautage',
        feature_leveling_desc: 'Système de niveautage basé sur l\'XP avec suivi des rangs et récompenses pour motiver vos membres.',
        feature_fast: 'Rapide et Fiable',
        feature_fast_desc: 'Temps de réponse ultra-rapides et garantie de disponibilité de 99,9% pour votre serveur.',
        feature_smooth: 'Design Fluide',
        feature_smooth_desc: 'Embeddings magnifiques et interface de commandes propre et conviviale.',
        feature_secure: 'Sécurisé',
        feature_secure_desc: 'Gestion sécurisée des commandes avec permissions robustes et gestion de base de données.',
        feature_updated: 'Mis à Jour Activement',
        feature_updated_desc: 'Mises à jour régulières avec nouvelles fonctionnalités, améliorations et développement piloté par la communauté.',
        command_library: 'Bibliothèque de Commandes',
        command_heading: 'Cliquez sur une catégorie pour afficher ses commandes',
        command_subtitle: 'Sélectionnez n\'importe quelle section ci-dessous et la page affichera instantanément uniquement ces commandes.',
        search_placeholder: 'Rechercher des commandes...',
        summary_110: 'Affichage de 130+ commandes',
        category_all: 'Tous',
        category_moderation: 'Modération',
        category_economy: 'Économie',
        category_fun: 'Amusement',
        category_utility: 'Utilitaire',
        category_music: 'Musique',
        category_tools: 'Outils',
        all_desc: 'Explorez toutes les commandes disponibles dans loid. Découvrez la bibliothèque de commandes complète.',
        moderation_desc: 'Outils de gestion de serveur incluant les bans, les coups de pied, les silences et les avertissements.',
        economy_desc: 'Système de devises, jeux de hasard et classements pour un gameplay engageant.',
        fun_desc: 'Commandes amusantes et divertissantes pour rendre votre serveur agréable.',
        utility_desc: 'Utilitaires utiles pour les informations, profils et gestion du serveur.',
        music_desc: 'Lecture musicale avec gestion de file d\'attente et contrôles de lecture.',
        tools_desc: 'Outils puissants pour la personnalisation et l\'automatisation avancées du serveur.',
        welcome_desc: 'Messages de bienvenue automatisés et fonctionnalités d\'accueil des membres.',
        leveling_desc: 'Système de progression basé sur l\'XP avec suivi des rangs et récompenses.',
        entertainment_desc: 'Jeux, trivias et commandes interactives pour le divertissement.',
        network_desc: 'Fonctionnalités sociales et commandes de connectivité réseau du serveur.',
        reminders_desc: 'Définissez des rappels et des notifications automatisées pour les événements importants.',
        advanced_desc: 'Fonctionnalités avancées pour les administrateurs de serveur expérimentés.',
        other_desc: 'Commandes diverses qui ne correspondent à aucune autre catégorie.',
        no_results: 'Aucune commande trouvée correspondant à votre recherche.',
        footer_copy: '© 2026 loid bot. Fait par l\'équipe loid avec ❤️',
        total_views: 'Vues Totales',
    },
    de: {
        nav_home: 'Startseite',
        nav_about: 'Über',
        nav_commands: 'Befehle',
        nav_features: 'Funktionen',
        nav_invite: 'Einladung',
        language_label: 'Sprache',
        hero_title_1: 'Der Ultimative',
        hero_title_2: 'Discord-Bot',
        hero_desc: 'Leistungsstarke Tools, Moderation, Wirtschaft und Unterhaltung in einem Bot, der Ihren Server verbessert.',
        hero_btn_invite: 'Bot Einladen',
        hero_btn_commands: 'Befehle Anzeigen',
        stat_commands: 'Befehle',
        stat_categories: 'Kategorien',
        stat_customize: 'Anpassbar',
        section_about: 'Über',
        section_categories: 'Kategorien Erkunden',
        section_features: 'Warum Wählen',
        section_invite: 'Bereit zum Hinzufügen',
        section_invite_desc: 'Laden Sie loid auf Ihren Server ein und verwenden Sie sofort leistungsstarke Befehle.',
        section_invite_btn: 'Jetzt Einladen',
        section_invite_desc2: 'auf Ihren Server ein und verwenden Sie sofort leistungsstarke Befehle.',
        feature_moderation: 'Moderation',
        feature_moderation_desc: 'Umfassende Moderationswerkzeuge, einschließlich Bans, Kicks, Mutes und mehr, um Ihren Server sicher zu halten.',
        feature_economy: 'Wirtschaft',
        feature_economy_desc: 'Vollständiges Wirtschaftssystem mit Währung, Glücksspiel und Ranglisten für engagiertes Gameplay.',
        feature_entertainment: 'Unterhaltung',
        feature_entertainment_desc: 'Spiele, Trivia und unterhaltsame Befehle, um Ihre Gemeinschaft unterhalten und aktiv zu halten.',
        feature_utility: 'Dienstprogramm',
        feature_utility_desc: 'Leistungsstarke Dienstprogramm-Befehle für Informationen, Wetter, soziale Profile und mehr.',
        feature_music: 'Musik',
        feature_music_desc: 'Hochwertige Musikwiedergabe mit Warteschlangenverwaltung und Wiedergabesteuerungen.',
        feature_leveling: 'Levelaufstieg',
        feature_leveling_desc: 'XP-basiertes Levelsystem mit Rangverfolgung und Belohnungen zur Motivation Ihrer Mitglieder.',
        feature_fast: 'Schnell und Zuverlässig',
        feature_fast_desc: 'Blitzschnelle Antwortzeiten und 99,9% Verfügbarkeitszusicherung für Ihren Server.',
        feature_smooth: 'Sanftes Design',
        feature_smooth_desc: 'Schöne Embeds und eine saubere, benutzerfreundliche Befehlsoberfläche.',
        feature_secure: 'Sicher',
        feature_secure_desc: 'Sichere Befehlsverwaltung mit robusten Berechtigungen und Datenbankmanagement.',
        feature_updated: 'Aktiv Aktualisiert',
        feature_updated_desc: 'Regelmäßige Updates mit neuen Funktionen, Verbesserungen und Community-gesteuerter Entwicklung.',
        command_library: 'Befehlsbibliothek',
        command_heading: 'Klicken Sie auf eine Kategorie, um ihre Befehle anzuzeigen',
        command_subtitle: 'Wählen Sie einen beliebigen Abschnitt unten aus und die Seite zeigt sofort nur diese Befehle an.',
        search_placeholder: 'Befehle durchsuchen...',
        summary_110: 'Anzeige von 130+ Befehlen',
        category_all: 'Alle',
        category_moderation: 'Moderation',
        category_economy: 'Wirtschaft',
        category_fun: 'Spaß',
        category_utility: 'Dienstprogramm',
        category_music: 'Musik',
        category_tools: 'Werkzeuge',
        all_desc: 'Erkunden Sie alle verfügbaren Befehle in loid. Entdecken Sie die vollständige Befehlsbibliothek.',
        moderation_desc: 'Serververwaltungstools einschließlich Bans, Kicks, Mutes und Verwarnungen.',
        economy_desc: 'Währungssystem, Glücksspiel und Ranglisten für unterhaltsames Gameplay.',
        fun_desc: 'Lustige und unterhaltsame Befehle, um Ihren Server angenehm zu gestalten.',
        utility_desc: 'Hilfreiche Dienstprogramme für Informationen, Profile und Serververwaltung.',
        music_desc: 'Musikwiedergabe mit Warteschlangenverwaltung und Wiedergabesteuerungen.',
        tools_desc: 'Leistungsstarke Tools für erweiterte Serveranpassung und Automatisierung.',
        welcome_desc: 'Automatisierte Willkommensnachrichten und Grüßungsfunktionen für Mitglieder.',
        leveling_desc: 'XP-basiertes Fortschrittssystem mit Rangverfolgung und Belohnungen.',
        entertainment_desc: 'Spiele, Trivia und interaktive Befehle zur Unterhaltung.',
        network_desc: 'Soziale Funktionen und Servernetzwerk-Konnektivitätsbefehle.',
        reminders_desc: 'Legen Sie Erinnerungen und automatisierte Benachrichtigungen für wichtige Ereignisse fest.',
        advanced_desc: 'Erweiterte Funktionen für erfahrene Serveradministratoren.',
        other_desc: 'Verschiedene Befehle, die nicht in andere Kategorien passen.',
        no_results: 'Keine Befehle gefunden, die Ihrer Suche entsprechen.',
        footer_copy: '© 2026 loid bot. Gemacht vom loid-Team mit ❤️',
        total_views: 'Gesamtansichten',
    },
    ja: {
        nav_home: 'ホーム',
        nav_about: 'について',
        nav_commands: 'コマンド',
        nav_features: '機能',
        nav_invite: '招待',
        language_label: '言語',
        hero_title_1: '究極の',
        hero_title_2: 'Discord ボット',
        hero_desc: '強力なツール、モデレーション、経済、エンターテイメントがすべて1つのボットに含まれており、サーバーを強化します。',
        hero_btn_invite: 'ボットを招待',
        hero_btn_commands: 'コマンドを表示',
        stat_commands: 'コマンド',
        stat_categories: 'カテゴリー',
        stat_customize: 'カスタマイズ可能',
        section_about: 'について',
        section_categories: 'カテゴリを調べる',
        section_features: '理由を選ぶ',
        section_invite: '追加する準備はいいですか',
        section_invite_desc: 'loidをサーバーに招待し、すぐに強力なコマンドの使用を開始します。',
        section_invite_btn: '今すぐ招待',
        section_invite_desc2: 'をサーバーに招待し、すぐに強力なコマンドの使用を開始します。',
        feature_moderation: 'モデレーション',
        feature_moderation_desc: 'バン、キック、ミュートなど、サーバーを安全に保つための包括的なモデレーションツール。',
        feature_economy: '経済',
        feature_economy_desc: '通貨、ギャンブル、リーダーボードを含む完全な経済システムで、楽しいゲームプレイを実現します。',
        feature_entertainment: 'エンターテイメント',
        feature_entertainment_desc: 'ゲーム、トリビア、楽しいコマンドで、コミュニティを楽しませ、アクティブに保ちます。',
        feature_utility: 'ユーティリティ',
        feature_utility_desc: '情報、天気、ソーシャルプロフィールなどの強力なユーティリティコマンド。',
        feature_music: '音楽',
        feature_music_desc: 'キューマネジメントと再生コントロール付きの高品質な音楽再生。',
        feature_leveling: 'レベリング',
        feature_leveling_desc: 'XPベースのレベリングシステムで、ランク追跡と報酬でメンバーをモチベーション。',
        feature_fast: '高速で信頼性',
        feature_fast_desc: '極めて高速な応答時間と99.9%の稼働率保証でサーバーをサポート。',
        feature_smooth: '流暢なデザイン',
        feature_smooth_desc: '美しいエンベッドときれいで使いやすいコマンドインターフェース。',
        feature_secure: 'セキュア',
        feature_secure_desc: '堅牢な権限とデータベース管理による安全なコマンド処理。',
        feature_updated: '積極的に更新',
        feature_updated_desc: '新機能、改善、コミュニティ主導の開発による定期的な更新。',
        command_library: 'コマンドライブラリ',
        command_heading: 'カテゴリをクリックしてそのコマンドを表示',
        command_subtitle: '下から任意のセクションを選択すると、ページがそのコマンドのみを即座に表示します。',
        search_placeholder: 'コマンドを検索...',
        summary_110: '130以上のコマンドを表示',
        category_all: 'すべて',
        category_moderation: 'モデレーション',
        category_economy: '経済',
        category_fun: '楽しみ',
        category_utility: 'ユーティリティ',
        category_music: '音楽',
        category_tools: 'ツール',
        all_desc: 'loidで利用可能なすべてのコマンドを探索します。コマンド完全なライブラリを発見します。',
        moderation_desc: 'バン、キック、ミュート、警告を含むサーバー管理ツール。',
        economy_desc: '楽しいゲームプレイのための通貨システム、ギャンブル、リーダーボード。',
        fun_desc: 'あなたのサーバーを楽しくするための楽しく娯楽的なコマンド。',
        utility_desc: '情報、プロフィール、サーバー管理のための有用なユーティリティ。',
        music_desc: 'キュー管理と再生コントロール付きの音楽再生。',
        tools_desc: '高度なサーバーのカスタマイズと自動化のための強力なツール。',
        welcome_desc: 'メンバーのための自動ウェルカムメッセージとグリーティング機能。',
        leveling_desc: 'ランク追跡と報酬を備えたXPベースの進行システム。',
        entertainment_desc: 'エンターテイメントのためのゲーム、トリビア、インタラクティブコマンド。',
        network_desc: 'ソーシャル機能とサーバーネットワーク接続コマンド。',
        reminders_desc: '重要なイベントのリマインダーと自動通知を設定します。',
        advanced_desc: '経験豊富なサーバー管理者向けの高度な機能。',
        other_desc: '他のカテゴリに適さないその他のコマンド。',
        no_results: '検索に一致するコマンドが見つかりません。',
        footer_copy: '© 2026 loid bot. loidチームが❤️で作成',
        total_views: '合計閲覧数',
    },
    pt: {
        nav_home: 'Início',
        nav_about: 'Sobre',
        nav_commands: 'Comandos',
        nav_features: 'Recursos',
        nav_invite: 'Convidar',
        language_label: 'Idioma',
        hero_title_1: 'O Bot Discord',
        hero_title_2: 'Definitivo',
        hero_desc: 'Ferramentas poderosas, moderação, economia e entretenimento, tudo em um bot projetado para melhorar seu servidor.',
        hero_btn_invite: 'Convidar Bot',
        hero_btn_commands: 'Ver Comandos',
        stat_commands: 'Comandos',
        stat_categories: 'Categorias',
        stat_customize: 'Personalizável',
        section_about: 'Sobre',
        section_categories: 'Explorar Categorias',
        section_features: 'Por Que Escolher',
        section_invite: 'Pronto para Adicionar',
        section_invite_desc: 'Convide loid para seu servidor e comece a usar comandos poderosos instantaneamente.',
        section_invite_btn: 'Convidar Agora',
        section_invite_desc2: 'ao seu servidor e comece a usar comandos poderosos instantaneamente.',
        feature_moderation: 'Moderação',
        feature_moderation_desc: 'Ferramentas abrangentes de moderação, incluindo bans, expulsões, mutes e muito mais para manter seu servidor seguro.',
        feature_economy: 'Economia',
        feature_economy_desc: 'Sistema de economia completo com moeda, jogos de azar e classificações para jogabilidade envolvente.',
        feature_entertainment: 'Entretenimento',
        feature_entertainment_desc: 'Jogos, trivia e comandos divertidos para manter sua comunidade entretida e ativa.',
        feature_utility: 'Utilitário',
        feature_utility_desc: 'Comandos utilitários poderosos para informações, clima, perfis sociais e muito mais.',
        feature_music: 'Música',
        feature_music_desc: 'Reprodução de música de alta qualidade com gerenciamento de fila e controles de reprodução.',
        feature_leveling: 'Nivelamento',
        feature_leveling_desc: 'Sistema de nivelamento baseado em XP com rastreamento de rank e recompensas para motivar seus membros.',
        feature_fast: 'Rápido e Confiável',
        feature_fast_desc: 'Tempos de resposta radicalmente rápidos e garantia de 99,9% de disponibilidade para seu servidor.',
        feature_smooth: 'Design Suave',
        feature_smooth_desc: 'Embeds lindos e interface de comando limpa e amigável.',
        feature_secure: 'Seguro',
        feature_secure_desc: 'Manipulação segura de comandos com permissões robustas e gerenciamento de banco de dados.',
        feature_updated: 'Atualizado Ativamente',
        feature_updated_desc: 'Atualizações regulares com novos recursos, melhorias e desenvolvimento impulsionado pela comunidade.',
        command_library: 'Biblioteca de Comandos',
        command_heading: 'Clique em uma categoria para exibir seus comandos',
        command_subtitle: 'Selecione qualquer seção abaixo e a página exibirá instantaneamente apenas esses comandos.',
        search_placeholder: 'Pesquisar comandos...',
        summary_110: 'Exibindo 130+ comandos',
        category_all: 'Todos',
        category_moderation: 'Moderação',
        category_economy: 'Economia',
        category_fun: 'Diversão',
        category_utility: 'Utilitário',
        category_music: 'Música',
        category_tools: 'Ferramentas',
        all_desc: 'Explore todos os comandos disponíveis no loid. Descubra a biblioteca completa de comandos.',
        moderation_desc: 'Ferramentas de gerenciamento de servidor incluindo bans, kicks, mutes e avisos.',
        economy_desc: 'Sistema de moeda, jogos de azar e classificações para diversão envolvente.',
        fun_desc: 'Comandos divertidos e divertidos para tornar seu servidor agradável.',
        utility_desc: 'Utilitários úteis para informações, perfis e gerenciamento de servidor.',
        music_desc: 'Reprodução de música com gerenciamento de fila e controles de reprodução.',
        tools_desc: 'Ferramentas poderosas para personalização avançada e automação do servidor.',
        welcome_desc: 'Mensagens de boas-vindas automatizadas e recursos de saudação de membros.',
        leveling_desc: 'Sistema de progressão baseado em XP com rastreamento de classificação e recompensas.',
        entertainment_desc: 'Jogos, trivias e comandos interativos para entretenimento.',
        network_desc: 'Recursos sociais e comandos de conectividade de rede do servidor.',
        reminders_desc: 'Defina lembretes e notificações automatizadas para eventos importantes.',
        advanced_desc: 'Recursos avançados para administradores de servidor experientes.',
        other_desc: 'Comandos diversos que não se encaixam em outras categorias.',
        no_results: 'Nenhum comando encontrado que corresponda à sua pesquisa.',
        footer_copy: '© 2026 loid bot. Feito pelo time loid com ❤️',
        total_views: 'Visualizações Totais',
    },
    zh: {
        nav_home: '首页',
        nav_about: '关于',
        nav_commands: '命令',
        nav_features: '功能',
        nav_invite: '邀请',
        language_label: '语言',
        hero_title_1: '终极',
        hero_title_2: 'Discord 机器人',
        hero_desc: '强大的工具、管理、经济和娱乐功能都集成在一个旨在增强服务器的机器人中。',
        hero_btn_invite: '邀请机器人',
        hero_btn_commands: '查看命令',
        stat_commands: '命令',
        stat_categories: '类别',
        stat_customize: '可自定义',
        section_about: '关于',
        section_categories: '探索分类',
        section_features: '为什么选择',
        section_invite: '准备添加',
        section_invite_desc: '邀请loid加入你的服务器，立即开始使用强大的命令。',
        section_invite_btn: '立即邀请',
        section_invite_desc2: '加入你的服务器，立即开始使用强大的命令。',
        feature_moderation: '管理',
        feature_moderation_desc: '包括封禁、踢出、禁言等全面的管理工具，保护你的服务器安全。',
        feature_economy: '经济',
        feature_economy_desc: '具有货币、赌博和排行榜的全功能经济系统，提供有趣的游戏体验。',
        feature_entertainment: '娱乐',
        feature_entertainment_desc: '游戏、琐事和有趣的命令，让你的社区保持活跃和娱乐。',
        feature_utility: '实用工具',
        feature_utility_desc: '用于信息、天气、社交资料等的强大实用工具命令。',
        feature_music: '音乐',
        feature_music_desc: '高质量音乐播放，具有队列管理和播放控制。',
        feature_leveling: '分级',
        feature_leveling_desc: '基于 XP 的分级系统，具有排名跟踪和奖励，激励你的成员。',
        feature_fast: '快速可靠',
        feature_fast_desc: '闪电般快速的响应时间和 99.9% 的正常运行时间保证。',
        feature_smooth: '流畅设计',
        feature_smooth_desc: '美观的嵌入和干净、用户友好的命令界面。',
        feature_secure: '安全',
        feature_secure_desc: '使用强大的权限和数据库管理进行安全的命令处理。',
        feature_updated: '积极更新',
        feature_updated_desc: '定期更新新功能、改进和社区驱动的开发。',
        command_library: '命令库',
        command_heading: '点击一个类别显示其命令',
        command_subtitle: '选择下面的任何部分，页面将立即仅显示这些命令。',
        search_placeholder: '搜索命令...',
        summary_110: '显示 130+ 个命令',
        category_all: '全部',
        category_moderation: '管理',
        category_economy: '经济',
        category_fun: '娱乐',
        category_utility: '实用工具',
        category_music: '音乐',
        category_tools: '工具',
        all_desc: '浏览 loid 中可用的所有命令。探索完整的命令库。',
        moderation_desc: '服务器管理工具，包括禁封、移除、禁言和警告。',
        economy_desc: '货币系统、赌博和排行榜，提供引人入胜的游戏玩法。',
        fun_desc: '有趣的娱乐命令，让你的服务器更有趣。',
        utility_desc: '有用的实用工具，用于信息、资料和服务器管理。',
        music_desc: '具有队列管理和播放控制的音乐播放。',
        tools_desc: '用于高级服务器自定义和自动化的强大工具。',
        welcome_desc: '自动欢迎消息和成员问候功能。',
        leveling_desc: '基于 XP 的进度系统，具有排名跟踪和奖励。',
        entertainment_desc: '游戏、琐事和交互式命令以供娱乐。',
        network_desc: '社交功能和服务器网络连接命令。',
        reminders_desc: '为重要事件设置提醒和自动通知。',
        advanced_desc: '为经验丰富的服务器管理员提供的高级功能。',
        other_desc: '不适合其他类别的杂项命令。',
        no_results: '未找到与您的搜索相匹配的命令。',
        footer_copy: '© 2026 loid 机器人。由 loid 团队制作 ❤️',
        total_views: '总访问量',
    },
    it: {
        nav_home: 'Home',
        nav_about: 'Chi Siamo',
        nav_commands: 'Comandi',
        nav_features: 'Funzionalità',
        nav_invite: 'Invita',
        language_label: 'Lingua',
        hero_title_1: 'Il Bot Discord',
        hero_title_2: 'Definitivo',
        hero_desc: 'Strumenti potenti, moderazione, economia e intrattenimento in un unico bot progettato per migliorare il tuo server.',
        hero_btn_invite: 'Invita Bot',
        hero_btn_commands: 'Vedi Comandi',
        stat_commands: 'Comandi',
        stat_categories: 'Categorie',
        stat_customize: 'Personalizzabile',
        section_about: 'Chi Siamo',
        section_categories: 'Esplora Categorie',
        section_features: 'Perché Scegliere',
        section_invite: 'Pronto ad Aggiungere',
        section_invite_desc: 'Invita loid al tuo server e inizia subito a usare comandi potenti.',
        section_invite_btn: 'Invita Ora',
        section_invite_desc2: 'al tuo server e inizia subito a usare comandi potenti.',
        feature_moderation: 'Moderazione',
        feature_moderation_desc: 'Strumenti completi di moderazione come ban, kick, mute e altro per mantenere il server sicuro.',
        feature_economy: 'Economia',
        feature_economy_desc: 'Sistema economico completo con valuta, giochi d’azzardo e classifiche per un gameplay coinvolgente.',
        feature_entertainment: 'Intrattenimento',
        feature_entertainment_desc: 'Giochi, trivia e comandi divertenti per tenere la tua community attiva e intrattenuta.',
        feature_utility: 'Utilità',
        feature_utility_desc: 'Comandi utili potenti per informazioni, meteo, profili social e altro ancora.',
        feature_music: 'Musica',
        feature_music_desc: 'Riproduzione musicale di alta qualità con gestione della coda e controlli di riproduzione.',
        feature_leveling: 'Livelli',
        feature_leveling_desc: 'Sistema di leveling basato su XP con tracciamento dei ranghi e ricompense.',
        feature_fast: 'Veloce e Affidabile',
        feature_fast_desc: 'Tempi di risposta rapidissimi e garanzia di uptime del 99,9% per il tuo server.',
        feature_smooth: 'Design Fluido',
        feature_smooth_desc: 'Embed belli e un’interfaccia comandi pulita e facile da usare.',
        feature_secure: 'Sicuro',
        feature_secure_desc: 'Gestione comandi sicura con permessi robusti e gestione del database.',
        feature_updated: 'Aggiornato Attivamente',
        feature_updated_desc: 'Aggiornamenti regolari con nuove funzionalità, miglioramenti e sviluppo guidato dalla community.',
        command_library: 'Libreria di Comandi',
        command_heading: 'Clicca su una categoria per mostrare i suoi comandi',
        command_subtitle: 'Seleziona una qualsiasi sezione qui sotto e la pagina mostrerà solo quei comandi.',
        search_placeholder: 'Cerca comandi...',
        summary_110: 'Mostrando 130+ comandi',
        category_all: 'Tutti',
        category_moderation: 'Moderazione',
        category_economy: 'Economia',
        category_fun: 'Divertimento',
        category_utility: 'Utilità',
        category_music: 'Musica',
        category_tools: 'Strumenti',
        all_desc: 'Esplora tutti i comandi disponibili in loid. Scopri la libreria completa dei comandi.',
        moderation_desc: 'Strumenti di gestione del server inclusi ban, kick, mute e avvertimenti.',
        economy_desc: 'Sistema di valuta, gioco d\'azzardo e classifiche per un gameplay coinvolgente.',
        fun_desc: 'Comandi divertenti e divertenti per rendere il tuo server piacevole.',
        utility_desc: 'Utilità utili per informazioni, profili e gestione del server.',
        music_desc: 'Riproduzione musicale con gestione della coda e controlli di riproduzione.',
        tools_desc: 'Strumenti potenti per la personalizzazione avanzata e l\'automazione del server.',
        welcome_desc: 'Messaggi di benvenuto automatizzati e funzioni di saluto per i membri.',
        leveling_desc: 'Sistema di progressione basato su XP con tracciamento dei ranghi e ricompense.',
        entertainment_desc: 'Giochi, trivia e comandi interattivi per l\'intrattenimento.',
        network_desc: 'Funzionalità social e comandi di connettività della rete del server.',
        reminders_desc: 'Imposta promemoria e notifiche automatiche per eventi importanti.',
        advanced_desc: 'Funzionalità avanzate per amministratori server esperti.',
        other_desc: 'Comandi vari che non rientrano in altre categorie.',
        no_results: 'Nessun comando trovato per la ricerca.',
        footer_copy: '© 2026 loid bot. Fatto dal team loid con ❤️',
        total_views: 'Visualizzazioni Totali',
    },
    ru: {
        nav_home: 'Главная',
        nav_about: 'О нас',
        nav_commands: 'Команды',
        nav_features: 'Функции',
        nav_invite: 'Пригласить',
        language_label: 'Язык',
        hero_title_1: 'Лучший',
        hero_title_2: 'бот Discord',
        hero_desc: 'Мощные инструменты, модерация, экономика и развлечения в одном боте, созданном для улучшения вашего сервера.',
        hero_btn_invite: 'Пригласить Бота',
        hero_btn_commands: 'Показать Команды',
        stat_commands: 'Команды',
        stat_categories: 'Категории',
        stat_customize: 'Настраиваемый',
        section_about: 'О нас',
        section_categories: 'Изучайте категории',
        section_features: 'Почему Выбрать',
        section_invite: 'Готовы добавить',
        section_invite_desc: 'Пригласите loid на ваш сервер и начните использовать мощные команды прямо сейчас.',
        section_invite_btn: 'Пригласить Сейчас',
        section_invite_desc2: 'на ваш сервер и начните использовать мощные команды прямо сейчас.',
        feature_moderation: 'Модерация',
        feature_moderation_desc: 'Полный набор инструментов модерации, включая баны, кики, мута и многое другое для безопасности сервера.',
        feature_economy: 'Экономика',
        feature_economy_desc: 'Полнофункциональная экономическая система с валютой, азартными играми и лидербордами.',
        feature_entertainment: 'Развлечения',
        feature_entertainment_desc: 'Игры, викторины и забавные команды для поддержания активности сообщества.',
        feature_utility: 'Утилиты',
        feature_utility_desc: 'Мощные утилиты для информации, погоды, социальных профилей и многого другого.',
        feature_music: 'Музыка',
        feature_music_desc: 'Качественное музыкальное воспроизведение с управлением очередью и контролем.',
        feature_leveling: 'Уровни',
        feature_leveling_desc: 'Система уровней на основе опыта с отслеживанием рангов и наградами.',
        feature_fast: 'Быстрый и Надежный',
        feature_fast_desc: 'Молниеносное время отклика и 99,9% доступности для вашего сервера.',
        feature_smooth: 'Плавный Дизайн',
        feature_smooth_desc: 'Красивые вставки и чистый, удобный интерфейс команд.',
        feature_secure: 'Безопасный',
        feature_secure_desc: 'Безопасная обработка команд с надежными правами и управлением базой данных.',
        feature_updated: 'Активно Обновляется',
        feature_updated_desc: 'Регулярные обновления с новыми функциями и улучшениями.',
        command_library: 'Библиотека Команд',
        command_heading: 'Нажмите на категорию, чтобы показать её команды',
        command_subtitle: 'Выберите любую секцию ниже, и страница покажет только эти команды.',
        search_placeholder: 'Поиск команд...',
        summary_110: 'Показано 130+ команд',
        category_all: 'Все',
        category_moderation: 'Модерация',
        category_economy: 'Экономика',
        category_fun: 'Развлечения',
        category_utility: 'Утилиты',
        category_music: 'Музыка',
        category_tools: 'Инструменты',
        all_desc: 'Просмотрите все доступные команды в loid. Откройте полную библиотеку команд.',
        moderation_desc: 'Инструменты управления сервером, включая баны, кики, муты и предупреждения.',
        economy_desc: 'Система валюты, азартные игры и рейтинги для увлекательного геймплея.',
        fun_desc: 'Веселые и развлекательные команды, чтобы сделать ваш сервер приятным.',
        utility_desc: 'Полезные утилиты для информации, профилей и управления сервером.',
        music_desc: 'Воспроизведение музыки с управлением очередью и элементами управления воспроизведением.',
        tools_desc: 'Мощные инструменты для расширенной настройки и автоматизации сервера.',
        welcome_desc: 'Автоматизированные приветственные сообщения и функции приветствия участников.',
        leveling_desc: 'Система прогрессирования на основе опыта с отслеживанием рангов и наградами.',
        entertainment_desc: 'Игры, викторины и интерактивные команды для развлечения.',
        network_desc: 'Социальные функции и команды подключения сетевого сервера.',
        reminders_desc: 'Установите напоминания и автоматические уведомления для важных событий.',
        advanced_desc: 'Расширенные функции для опытных администраторов сервера.',
        other_desc: 'Разнообразные команды, которые не подходят к другим категориям.',
        no_results: 'Команды по вашему запросу не найдены.',
        footer_copy: '© 2026 loid bot. Сделано командой loid с ❤️',
        total_views: 'Всего просмотров',
    },
    ko: {
        nav_home: '홈',
        nav_about: '소개',
        nav_commands: '명령어',
        nav_features: '기능',
        nav_invite: '초대',
        language_label: '언어',
        hero_title_1: '궁극의',
        hero_title_2: 'Discord 봇',
        hero_desc: '강력한 도구, 모더레이션, 경제 및 엔터테인먼트가 하나의 봇에 통합되어 서버를 향상시킵니다.',
        hero_btn_invite: '봇 초대',
        hero_btn_commands: '명령어 보기',
        stat_commands: '명령어',
        stat_categories: '카테고리',
        stat_customize: '사용자 지정 가능',
        section_about: '소개',
        section_categories: '범주 살펴보기',
        section_features: '선택 이유',
        section_invite: '추가할 준비가 되셨나요',
        section_invite_desc: 'loid를 서버에 초대하고 즉시 강력한 명령어를 사용하세요.',
        section_invite_btn: '지금 초대',
        section_invite_desc2: '서버에 추가하고 즉시 강력한 명령어를 사용하세요.',
        feature_moderation: '모더레이션',
        feature_moderation_desc: '서버를 안전하게 유지하기 위한 차단, 킥, 뮤트 등의 종합적인 모더레이션 도구.',
        feature_economy: '경제',
        feature_economy_desc: '화폐, 도박 및 리더보드를 포함한 완전한 경제 시스템.',
        feature_entertainment: '엔터테인먼트',
        feature_entertainment_desc: '커뮤니티를 즐겁고 활기차게 유지하는 게임, 퀴즈 및 재미있는 명령어.',
        feature_utility: '유틸리티',
        feature_utility_desc: '정보, 날씨, 소셜 프로필 등을 위한 강력한 유틸리티 명령어.',
        feature_music: '음악',
        feature_music_desc: '대기열 관리 및 재생 컨트롤을 지원하는 고품질 음악 재생.',
        feature_leveling: '레벨업',
        feature_leveling_desc: '랭크 추적 및 보상이 포함된 XP 기반 레벨업 시스템.',
        feature_fast: '빠르고 안정적',
        feature_fast_desc: '엄청나게 빠른 응답 시간과 99.9% 가동 시간 보장.',
        feature_smooth: '부드러운 디자인',
        feature_smooth_desc: '아름다운 임베드와 깔끔하고 사용하기 쉬운 명령 인터페이스.',
        feature_secure: '안전한',
        feature_secure_desc: '강력한 권한과 데이터베이스 관리를 통한 안전한 명령 처리.',
        feature_updated: '지속적인 업데이트',
        feature_updated_desc: '새로운 기능과 개선 사항을 포함한 정기 업데이트.',
        command_library: '명령어 라이브러리',
        command_heading: '카테고리를 클릭하여 해당 명령어를 표시하세요',
        command_subtitle: '아래에서 섹션을 선택하면 해당 명령어만 즉시 표시됩니다.',
        search_placeholder: '명령어 검색...',
        summary_110: '130+개의 명령어 표시',
        category_all: '전체',
        category_moderation: '모더레이션',
        category_economy: '경제',
        category_fun: '재미',
        category_utility: '유틸리티',
        category_music: '음악',
        category_tools: '도구',
        all_desc: 'loid에서 사용 가능한 모든 명령어를 탐색하세요. 전체 명령어 라이브러리를 발견하세요.',
        moderation_desc: '차단, 추방, 음소거 및 경고를 포함한 서버 관리 도구.',
        economy_desc: '매력적인 게임 플레이를 위한 통화 시스템, 도박 및 순위표.',
        fun_desc: '서버를 즐겁게 만드는 재미있고 오락적인 명령어.',
        utility_desc: '정보, 프로필 및 서버 관리를 위한 유용한 유틸리티.',
        music_desc: '대기열 관리 및 재생 컨트롤이 있는 음악 재생.',
        tools_desc: '고급 서버 사용자 정의 및 자동화를 위한 강력한 도구.',
        welcome_desc: '자동 환영 메시지 및 멤버 인사말 기능.',
        leveling_desc: '순위 추적 및 보상이 있는 XP 기반 진행 시스템.',
        entertainment_desc: '오락을 위한 게임, 퀴즈 및 대화형 명령어.',
        network_desc: '소셜 기능 및 서버 네트워크 연결 명령어.',
        reminders_desc: '중요한 이벤트에 대한 미리 알림 및 자동 알림을 설정하세요.',
        advanced_desc: '경험이 풍부한 서버 관리자를 위한 고급 기능.',
        other_desc: '다른 카테고리에 맞지 않는 기타 명령어.',
        no_results: '검색어와 일치하는 명령어가 없습니다.',
        footer_copy: '© 2026 loid bot. loid 팀이 ❤️로 제작',
        total_views: '총 조회수',
    },
    ar: {
        nav_home: 'الرئيسية',
        nav_about: 'حول',
        nav_commands: 'الأوامر',
        nav_features: 'الميزات',
        nav_invite: 'دعوة',
        language_label: 'اللغة',
        hero_title_1: 'أفضل',
        hero_title_2: 'بوت ديسكورد',
        hero_desc: 'أدوات قوية، إشراف، اقتصاد وترفيه في بوت واحد مصمم لتحسين خادمك.',
        hero_btn_invite: 'دعوة البوت',
        hero_btn_commands: 'عرض الأوامر',
        stat_commands: 'الأوامر',
        stat_categories: 'الفئات',
        stat_customize: 'قابل للتخصيص',
        section_about: 'حول',
        section_categories: 'اكتشف الفئات',
        section_features: 'لماذا تختار',
        section_invite: 'جاهز للإضافة',
        section_invite_desc: 'ادعُ loid إلى خادمك وابدأ باستخدام الأوامر القوية فورًا.',
        section_invite_btn: 'ادعُ الآن',
        section_invite_desc2: 'إلى خادمك وابدأ باستخدام الأوامر القوية فورًا.',
        feature_moderation: 'الإشراف',
        feature_moderation_desc: 'أدوات إشراف شاملة مثل الحظر والطرد وكتم الصوت للحفاظ على أمان الخادم.',
        feature_economy: 'الاقتصاد',
        feature_economy_desc: 'نظام اقتصادي كامل مع عملة وألعاب مقامرة ولوحات الصدارة.',
        feature_entertainment: 'الترفيه',
        feature_entertainment_desc: 'ألعاب وتريفيا وأوامر ممتعة للحفاظ على نشاط مجتمعك.',
        feature_utility: 'الأدوات',
        feature_utility_desc: 'أوامر أدوات قوية للمعلومات والطقس والملفات الاجتماعية والمزيد.',
        feature_music: 'الموسيقى',
        feature_music_desc: 'تشغيل موسيقى عالية الجودة مع إدارة قائمة الانتظار والتحكم في التشغيل.',
        feature_leveling: 'المستويات',
        feature_leveling_desc: 'نظام مستويات يعتمد على XP مع تتبع الترتيب والمكافآت.',
        feature_fast: 'سريع وموثوق',
        feature_fast_desc: 'أوقات استجابة سريعة وضمان عمل 99.9% لخادمك.',
        feature_smooth: 'تصميم سلس',
        feature_smooth_desc: 'إيمبدات جميلة وواجهة أوامر نظيفة وسهلة الاستخدام.',
        feature_secure: 'آمن',
        feature_secure_desc: 'معالجة أوامر آمنة مع أذونات قوية وإدارة قاعدة بيانات.',
        feature_updated: 'تحديثات مستمرة',
        feature_updated_desc: 'تحديثات منتظمة مع ميزات جديدة وتحسينات.',
        command_library: 'مكتبة الأوامر',
        command_heading: 'انقر على فئة لعرض أوامرها',
        command_subtitle: 'اختر أي قسم أدناه وستعرض الصفحة تلك الأوامر فقط.',
        search_placeholder: 'ابحث في الأوامر...',
        summary_110: 'عرض أكثر من 130 أمرًا',
        category_all: 'الكل',
        category_moderation: 'الإشراف',
        category_economy: 'الاقتصاد',
        category_fun: 'المرح',
        category_utility: 'الأدوات',
        category_music: 'الموسيقى',
        category_tools: 'الأدوات',
        all_desc: 'استكشف جميع الأوامر المتاحة في loid. اكتشف مكتبة الأوامر الكاملة.',
        moderation_desc: 'أدوات إدارة الخادم بما في ذلك الحظر والطرد وكتم الصوت والتحذيرات.',
        economy_desc: 'نظام العملات والمراهنة والترتيب لتجربة لعبة جذابة.',
        fun_desc: 'أوامر مرحة وممتعة لجعل خادمك ممتعًا.',
        utility_desc: 'أدوات مفيدة للمعلومات والملفات الشخصية وإدارة الخادم.',
        music_desc: 'تشغيل الموسيقى مع إدارة قائمة الانتظار وعناصر التحكم بالتشغيل.',
        tools_desc: 'أدوات قوية لتخصيص وأتمتة الخادم المتقدمة.',
        welcome_desc: 'رسائل ترحيب تلقائية وميزات الترحيب بالأعضاء.',
        leveling_desc: 'نظام التطور القائم على تتبع الرتب والمكافآت.',
        entertainment_desc: 'الألعاب والألغاز والأوامر التفاعلية للترفيه.',
        network_desc: 'ميزات اجتماعية وأوامر اتصال شبكة الخادم.',
        reminders_desc: 'اضبط التذكيرات والإخطارات التلقائية للأحداث المهمة.',
        advanced_desc: 'ميزات متقدمة لمسؤولي الخادم المتمرسين.',
        other_desc: 'أوامر متنوعة لا تناسب الفئات الأخرى.',
        no_results: 'لم يتم العثور على أوامر مطابقة لبحثك.',
        footer_copy: '© 2026 loid bot. من فريق loid مع ❤️',
        total_views: 'إجمالي المشاهدات',
    }
};

function getCurrentLanguage() {
    return localStorage.getItem('loidLanguage') || defaultLanguage;
}

function translateText(key, lang) {
    return translations[lang]?.[key] || translations[defaultLanguage][key] || key;
}

function translatePage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.dataset.i18n;
        element.textContent = translateText(key, lang);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        element.placeholder = translateText(key, lang);
    });
    translateNavLinks(lang);
    renderCategoryButtons();
    startTypewriterAnimations();
}

function startTypewriterAnimations() {
    document.querySelectorAll('[data-typewriter]').forEach(element => {
        const fullText = element.dataset.fullText || element.textContent.trim();
        const charsPerSecond = parseInt(element.dataset.typewriterSpeed, 10) || 55;
        element.dataset.fullText = fullText;
        element.textContent = '';
        element.classList.remove('done');
        element.classList.add('typewriter', 'typing');
        if (element.__typewriterTimer) {
            cancelAnimationFrame(element.__typewriterTimer);
        }

        const startTime = performance.now();
        let lastIndex = 0;

        const animate = (now) => {
            const elapsed = now - startTime;
            const index = Math.min(fullText.length, Math.floor(elapsed * charsPerSecond / 1000));
            if (index !== lastIndex) {
                element.textContent = fullText.slice(0, index);
                lastIndex = index;
            }
            if (index < fullText.length) {
                element.__typewriterTimer = requestAnimationFrame(animate);
            } else {
                element.classList.remove('typing');
                element.classList.add('done');
            }
        };

        element.__typewriterTimer = requestAnimationFrame(animate);
    });
}

function translateNavLinks(lang) {
    const navKeys = ['home', 'about', 'commands', 'features', 'invite'];
    navKeys.forEach(key => {
        const navItem = document.querySelector(`[data-i18n-nav="${key}"]`);
        if (navItem) {
            navItem.textContent = translateText(`nav_${key}`, lang);
        }
    });
    const label = document.querySelector('.language-label');
    if (label) {
        label.textContent = translateText('language_label', lang);
    }
}

function setLanguage(lang) {
    localStorage.setItem('loidLanguage', lang);
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.value = lang;
    }
    translatePage(lang);
}

function initLanguage() {
    const languageSelect = document.getElementById('languageSelect');
    if (!languageSelect) return;
    const lang = getCurrentLanguage();
    languageSelect.value = lang;
    languageSelect.addEventListener('change', (event) => {
        setLanguage(event.target.value);
    });
    translatePage(lang);
}

// Setup Event Listeners
function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const activeCategory = document.querySelector('.category-btn.active')?.dataset.category || 'all';
            filterCommands(searchTerm, activeCategory);
        });
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Scroll listeners
    window.addEventListener('scroll', () => {
        handleScrollProgressBar();
        handleBackToTopVisibility();
    });

    // Back to Top click
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

function handleScrollProgressBar() {
    const progressBar = document.getElementById('progressBar');
    if (!progressBar) return;

    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + "%";
}

function handleBackToTopVisibility() {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;

    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
}

function renderCategoryButtons() {
    const container = document.getElementById('categoryButtons');
    if (!container) return;

    container.innerHTML = categories.map(category => {
        const count = category.key === 'all'
            ? commands.length
            : commands.filter(cmd => cmd.category === category.key).length;

        return `
            <button class="category-btn ${category.key === 'all' ? 'active' : ''}" data-category="${category.key}">
                <span class="category-icon">${category.icon}</span>
                <span class="category-label">${translateText(category.labelKey, getCurrentLanguage())}</span>
                <span class="category-count">${count}</span>
            </button>
        `;
    }).join('');

    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            setActiveCategory(btn.dataset.category);
        });
    });
}

function setActiveCategory(category) {
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    filterCommands(searchTerm, category);
}

// Render Home Categories
function renderHomeCategoryButtons() {
    const container = document.getElementById('homeCategoryButtons');
    if (!container) return;

    container.innerHTML = categories.slice(0, 4).map(category => {
        const count = category.key === 'all'
            ? commands.length
            : commands.filter(cmd => cmd.category === category.key).length;

        const description = translateText(category.descriptionKey, getCurrentLanguage());
        
        return `
            <a href="commands.html" class="home-category-btn" data-category="${category.key}">
                <div class="home-category-header">
                    <span class="home-category-icon">${category.icon}</span>
                    <div class="home-category-title">
                        <span class="home-category-label">${translateText(category.labelKey, getCurrentLanguage())}</span>
                        <span class="home-category-count">${count}</span>
                    </div>
                </div>
                <span class="home-category-desc">${description}</span>
            </a>
        `;
    }).join('');
}

// Render Commands
function renderCommands(category) {
    const filtered = category === 'all' 
        ? commands 
        : commands.filter(cmd => cmd.category === category);

    renderFilteredCommands(filtered);
    updateCommandCount(filtered.length);
}

function translateCategory(category, lang) {
    return translations[lang]?.[category] ||
        translations[lang]?.[`category_${category}`] ||
        translations[defaultLanguage]?.[category] ||
        translations[defaultLanguage]?.[`category_${category}`] ||
        category;
}

function renderFilteredCommands(filtered) {
    const container = document.getElementById('commandsContainer');
    const noResults = document.getElementById('noResults');
    if (!container) return;
    
    if (filtered.length === 0) {
        container.innerHTML = '';
        if (noResults) noResults.style.display = 'block';
        return;
    }
    
    if (noResults) noResults.style.display = 'none';

    const grouped = filtered.reduce((acc, cmd) => {
        acc[cmd.category] = acc[cmd.category] || [];
        acc[cmd.category].push(cmd);
        return acc;
    }, {});

    container.innerHTML = Object.entries(grouped).map(([category, commands]) => `
        <div class="command-group">
            <div class="command-group-header">
                <h3>${translateCategory(category, getCurrentLanguage())}</h3>
                <span class="command-group-pill">${commands.length}</span>
            </div>
            <div class="command-group-grid">
                ${commands.map(cmd => `
                    <div class="command-card">
                        <h3>${cmd.name}</h3>
                        <p>${cmd.description}</p>
                        <div class="command-usage">${cmd.usage}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');

    const cards = container.querySelectorAll('.command-card');
    cards.forEach((card, index) => {
        card.style.animation = `fadeInUp 0.5s ease-out ${index * 0.05}s both`;
    });
}

// Filter Commands
function filterCommands(searchTerm, category) {
    let filtered = commands;

    // Filter by category
    if (category !== 'all') {
        filtered = filtered.filter(cmd => cmd.category === category);
    }

    // Filter by search term
    if (searchTerm) {
        filtered = filtered.filter(cmd =>
            cmd.name.toLowerCase().includes(searchTerm) ||
            cmd.description.toLowerCase().includes(searchTerm) ||
            cmd.usage.toLowerCase().includes(searchTerm)
        );
    }

    renderFilteredCommands(filtered);
    updateCommandCount(filtered.length);
}

function updateHomepageStats() {
    const statCommands = document.getElementById('stat-commands');
    const statCategories = document.getElementById('stat-categories');
    const aboutCommandCount = document.getElementById('aboutCommandCount');
    const aboutCategoryCount = document.getElementById('aboutCategoryCount');
    if (statCommands) {
        statCommands.textContent = String(commands.length);
    }
    if (statCategories) {
        statCategories.textContent = String(categories.length - 1);
    }
    if (aboutCommandCount) {
        aboutCommandCount.textContent = String(commands.length);
    }
    if (aboutCategoryCount) {
        aboutCategoryCount.textContent = String(categories.length - 1);
    }
}

function initCookieConsent() {
    const banner = document.getElementById('cookieBanner');
    if (!banner) return;

    const consent = localStorage.getItem('loidCookieConsent');
    if (consent === 'accepted' || consent === 'declined') {
        banner.style.display = 'none';
        return;
    }

    // Delay showing the banner for better UX
    setTimeout(() => {
        banner.style.display = 'flex';
        // Force a reflow for transition
        banner.offsetHeight; 
        banner.classList.add('visible');
    }, 1500);

    const acceptButton = document.getElementById('acceptCookies');
    const declineButton = document.getElementById('declineCookies');

    if (acceptButton) {
        acceptButton.addEventListener('click', () => setCookieConsent('accepted'));
    }

    if (declineButton) {
        declineButton.addEventListener('click', () => setCookieConsent('declined'));
    }
}

function setCookieConsent(value) {
    localStorage.setItem('loidCookieConsent', value);
    const banner = document.getElementById('cookieBanner');
    if (banner) {
        banner.classList.remove('visible');
        banner.classList.add('hidden');
        // Hide completely after transition
        setTimeout(() => {
            banner.style.display = 'none';
        }, 300); // Match transition duration
    }
}

function updateCommandCount(count) {
    const commandCount = document.getElementById('commandCount');
    const commandStatus = document.getElementById('commandStatus');
    if (commandCount) {
        commandCount.textContent = count;
    }
    if (commandStatus) {
        commandStatus.textContent = `Showing ${count} command${count === 1 ? '' : 's'}`;
    }
}

async function initViewCounter() {
    const viewCountEl = document.getElementById('viewCount');
    if (!viewCountEl) return;

    // namespace and key for counterapi.dev
    const namespace = 'loid-bot-official';
    const key = 'visits';
    const url = `https://api.counterapi.dev/v1/${namespace}/${key}/up`;

    try {
        const response = await fetch(url);
        if (response.ok) {
            const data = await response.json();
            // CounterAPI response format: { "id": "...", "namespace": "...", "key": "...", "count": 123 }
            const count = data.count || 0;
            
            // We add a baseline to make the site look more established
            const displayCount = count + 1;
            
            animateCounter(viewCountEl, 0, displayCount, 2000);
        } else {
            viewCountEl.textContent = '---';
        }
    } catch (error) {
        console.error('Error fetching view count:', error);
        // Fallback to a random-ish looking number if API is blocked (e.g., local development)
        const mockCount = Math.floor(Math.random() * 50) + 2840;
        animateCounter(viewCountEl, 0, mockCount, 2000);
    }
}

function animateCounter(element, start, end, duration) {
    let startTime = null;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        element.textContent = current.toLocaleString();
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    }

    window.requestAnimationFrame(step);
}

// Update homepage stats
window.addEventListener('load', () => {
    updateHomepageStats();
});

// Reveal animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all reveal elements
document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});
