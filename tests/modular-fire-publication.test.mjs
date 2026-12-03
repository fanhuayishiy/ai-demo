import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { parse } from 'parse5';
import { discoverPreviews } from '../scripts/prepare-pages.mjs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const readme = readFileSync(new URL('../README.md', import.meta.url), 'utf8');
const existingPreviews = [
  'habitat-interactive-home/dist/index.html',
  'orbit-heatpump-washer-dryer/dist/index.html',
  'boeing-787-digital-twin/dist/index.html',
  'sunny-side-kindergarten/dist/index.html',
  'hydrogen-energy-system/index.html',
  'campus-3d-dashboard/index.html',
  'mcb-2p-c16-blender-animation/index.html',
  'voxel-construction-site/preview.html',
  'voxel-ramen-stall/preview.html',
  'sakura-station-corner/dist/index.html',
  'sanfang-qixiang-atlas/dist/index.html',
  'terra-728-tractor-blender-animation/index.html',
  'sunset-flight-study/dist/index.html',
  'warehouse-demo/dist/client/index.html',
];
const firePreview = 'modular-fire-response/dist/index.html';
const fireTitle = 'FIRELINK · 分布式智能消防';
const roadsterPreview = 'roadster-escape-toll/index.html';
const roadsterTitle = 'Roadster 逃离收费站';
const oceanPreview = 'ocean-shallows/index.html';
const oceanTitle = '浅海 · Ocean Shallows';
const shipPreview = 'ship-in-a-bottle/index.html';
const shipTitle = '瓶中沧海 · 前进·梅利号';
const cubePreview = 'rubiks-cube-lab/index.html';
const cubeTitle = '三阶魔方实验室 · CUBE / LAB';
const portPreview = 'miniature-port/index.html';
const portTitle = '微缩港口 · Golden Hour Miniature Port';
const keyboardPreview = 'atelier-104/dist/index.html';
const keyboardTitle = 'ATELIER 104 · 机械键盘工作台';
const rainPreview = 'cyber-rain-district/index.html';
const rainTitle = '雨港 · 霓虹夜';
const basilicaPreview = 'sagrada-familia/index.html';
const basilicaTitle = 'Sagrada Família · 圣家堂建造时间线';
const townPreview = 'songfeng-town/dist/index.html';
const townTitle = '松风镇 · 体素乡村漫步';
const shipyardPreview = 'steel-tide-shipyard/dist/index.html';
const shipyardTitle = '钢潮入海 · 航母建造体素船厂';
const pianoPreview = 'largo-piano/index.html';
const pianoTitle = 'LARGO · 看键跟弹';
const trafficPreview = 'smart-traffic-intersection/dist/index.html';
const trafficTitle = '路序 · 智能交通路口';
const spiderPreview = 'spider-teardown/dist/index.html';
const spiderTitle = '机器人蜘蛛 · 八足拆解实验室';
const rexPreview = 'tyrant-rex/dist/index.html';
const rexTitle = 'TYRANT RX-01 · 机械霸王龙拆解档案';
const starshipPreview = 'starship-atlas/dist/index.html';
const starshipTitle = '星舰档案 · 第十五次飞行';
const dataCenterPreview = 'data-center-dashboard/index.html';
const dataCenterTitle = 'DC-01 · 机房运行态势';
const moltenPreview = 'molten-salt-tower/index.html';
const moltenTitle = '熔盐塔式发电站可视化';
const offroadPreview = 'offroad-expedition-4x4/index.html';
const offroadTitle = '荒野行者 · 复古四驱探险车';
const agrasPreview = 'agras-t50-teardown/dist/index.html';
const agrasTitle = 'DJI AGRAS T50 · 农业无人机 3D 拆解与飞行';
const chongqingPreview = 'chongqing-8d-rain-box/dist/index.html';
const chongqingTitle = '重庆 8D 山城雨夜微缩沙盘 · CHONGQING 8D RAIN BOX';
const qiniandianPreview = 'temple-of-heaven-qiniandian/dist/index.html';
const qiniandianTitle = '北京天坛 · 祈年殿';
const horizonPreview = 'horizon-05-helicopter/index.html';
const horizonTitle = '地平线 05 · 现代双发直升机';
const koiPondPreview = 'interactive-koi-pond/dist/index.html';
const koiPondTitle = '互动 3D 锦鲤池';
const wonderlightPreview = 'wonderlight-voxel-park/index.html';
const wonderlightTitle = '奇光乐园 · 浮空岛像素风游乐园';
const suitcasePreview = 'style-collector-suitcase/dist/index.html';
const suitcaseTitle = '画风收藏箱 · 四画风微缩旅行箱';
const sunsetCliffRvPreview = 'sunset-cliff-rv-diorama/dist/index.html';
const sunsetCliffRvTitle = '黄昏海崖房车营地 · 三渲二微缩景观';
const marineRanchPreview = 'offshore-marine-ranch/index.html';
const marineRanchTitle = '风渔共生 · 海上牧场立体沙盘';
const celestiaPreview = 'genshin-celestia/index.html';
const celestiaTitle = '原神 · 天空岛 Celestia';
const hongqiaoPreview = 'hongqiao-chunshi/dist/index.html';
const hongqiaoTitle = '虹桥春市 · 汴河三维体素长卷';
const airMailPreview = 'air-mail-skyship/index.html';
const airMailTitle = 'Air Mail · 浮空邮船';
const cologneCathedralPreview = 'cologne-cathedral/index.html';
const cologneCathedralTitle = '科隆大教堂 · Kölner Dom';
// 新项目一律追加到末尾，所以这个列表只会在尾部增长。
const appendedPreviews = [firePreview, roadsterPreview, oceanPreview, shipPreview, cubePreview, portPreview, keyboardPreview, rainPreview, basilicaPreview, townPreview, shipyardPreview, pianoPreview, trafficPreview, spiderPreview, rexPreview, starshipPreview, dataCenterPreview, moltenPreview, offroadPreview, agrasPreview, chongqingPreview, qiniandianPreview, horizonPreview, koiPondPreview, wonderlightPreview, suitcasePreview, sunsetCliffRvPreview, marineRanchPreview, celestiaPreview, hongqiaoPreview, airMailPreview, cologneCathedralPreview];

function* walk(node) {
  yield node;
  for (const child of node.childNodes ?? []) yield* walk(child);
}

const attribute = (node, name) => node?.attrs?.find(attr => attr.name === name)?.value;
const hasClass = (node, name) => (attribute(node, 'class') ?? '').split(/\s+/u).includes(name);
const text = node => [...walk(node)].filter(child => child.nodeName === '#text').map(child => child.value).join('').trim();
const nodes = [...walk(parse(html))];

/** 按标题取卡片，而不是按位置——位置会随新项目追加而变。 */
function cardByTitle(title) {
  const card = nodes.filter(node => hasClass(node, 'card'))
    .find(node => text([...walk(node)].find(child => child.tagName === 'h2')) === title);
  assert.ok(card, `首页缺少标题为「${title}」的卡片`);
  return [...walk(card)];
}

/** 卡片内的可交互预览链接。 */
function coverHref(cardNodes) {
  return attribute(cardNodes.find(node => node.tagName === 'a' && hasClass(node, 'badge') && hasClass(node, 'cover')), 'href');
}

test('collection appends new previews in the indexed order after the fourteen original pages', () => {
  assert.deepEqual(discoverPreviews(html), [...existingPreviews, ...appendedPreviews]);
});

test('homepage metadata advertises the number of runnable projects', () => {
  const description = nodes.find(node => node.tagName === 'meta' && attribute(node, 'name') === 'description');
  const count = /(?:^|\D)(\d+) 个可运行项目/u.exec(attribute(description, 'content'));
  assert.equal(Number(count?.[1]), existingPreviews.length + appendedPreviews.length);
});

test('Roadster card presents an offline mini-game with preview and prompt links', () => {
  const cardNodes = cardByTitle(roadsterTitle);
  const preview = cardNodes.find(node => node.tagName === 'a' && hasClass(node, 'badge') && hasClass(node, 'cover'));
  assert.equal(attribute(preview, 'href'), `./${roadsterPreview}`);
  const prompt = cardNodes.find(node => node.tagName === 'a' && hasClass(node, 'prompt-link'));
  assert.equal(attribute(prompt, 'href'), 'https://github.com/fanhuayishiy/ai-demo/blob/main/roadster-escape-toll/README.md');
  assert.equal(attribute(prompt, 'target'), '_blank');
  for (const rel of ['noopener', 'noreferrer']) assert.ok(attribute(prompt, 'rel').split(/\s+/u).includes(rel));
  const description = text(cardNodes.find(node => node.tagName === 'p'));
  for (const concept of ['冷气推进器', '车道', '翻滚', '补气', '本地排行榜', '离线']) {
    assert.ok(description.includes(concept), `Roadster description must mention ${concept}`);
  }
});

test('FIRELINK card keeps its preview and reproduction prompt links', () => {
  const cardNodes = cardByTitle(fireTitle);
  const preview = cardNodes.find(node => node.tagName === 'a' && hasClass(node, 'badge') && hasClass(node, 'cover'));
  assert.equal(attribute(preview, 'href'), `./${firePreview}`);
  const prompt = cardNodes.find(node => node.tagName === 'a' && hasClass(node, 'prompt-link'));
  assert.equal(attribute(prompt, 'href'), 'https://github.com/fanhuayishiy/ai-demo/blob/main/modular-fire-response/docs/RECREATE_PROMPT.zh-CN.md');
  assert.equal(attribute(prompt, 'target'), '_blank');
  for (const rel of ['noopener', 'noreferrer']) assert.ok(attribute(prompt, 'rel').split(/\s+/u).includes(rel));
  const description = text(cardNodes.find(node => node.tagName === 'p'));
  for (const concept of ['概念', '分布式调度', '两架承托无人机', '一架末端喷射机', '共用一根水带', '移动增压', '循环补水', '重载无人机物资投送']) {
    assert.ok(description.includes(concept), `FIRELINK description must mention ${concept}`);
  }
});

test('the newest project sits last in the homepage grid without displacing its predecessor', () => {
  const cards = nodes.filter(node => hasClass(node, 'card'));
  const cologneCathedral = [...walk(cards.at(-1))];
  assert.equal(text(cologneCathedral.find(node => node.tagName === 'h2')), cologneCathedralTitle);
  assert.equal(coverHref(cologneCathedral), `./${cologneCathedralPreview}`);
  const airMail = [...walk(cards.at(-2))];
  assert.equal(text(airMail.find(node => node.tagName === 'h2')), airMailTitle);
  assert.equal(coverHref(airMail), `./${airMailPreview}`);
  const hongqiao = [...walk(cards.at(-3))];
  assert.equal(text(hongqiao.find(node => node.tagName === 'h2')), hongqiaoTitle);
  assert.equal(coverHref(hongqiao), `./${hongqiaoPreview}`);
  const celestia = [...walk(cards.at(-4))];
  assert.equal(text(celestia.find(node => node.tagName === 'h2')), celestiaTitle);
  assert.equal(coverHref(celestia), `./${celestiaPreview}`);
  const marineRanch = [...walk(cards.at(-5))];
  assert.equal(text(marineRanch.find(node => node.tagName === 'h2')), marineRanchTitle);
  assert.equal(coverHref(marineRanch), `./${marineRanchPreview}`);
  const sunsetCliffRv = [...walk(cards.at(-6))];
  assert.equal(text(sunsetCliffRv.find(node => node.tagName === 'h2')), sunsetCliffRvTitle);
  assert.equal(coverHref(sunsetCliffRv), `./${sunsetCliffRvPreview}`);
  const suitcase = [...walk(cards.at(-7))];
  assert.equal(text(suitcase.find(node => node.tagName === 'h2')), suitcaseTitle);
  assert.equal(coverHref(suitcase), `./${suitcasePreview}`);
  const wonderlight = [...walk(cards.at(-8))];
  assert.equal(text(wonderlight.find(node => node.tagName === 'h2')), wonderlightTitle);
  assert.equal(coverHref(wonderlight), `./${wonderlightPreview}`);
  const koiPond = [...walk(cards.at(-9))];
  assert.equal(text(koiPond.find(node => node.tagName === 'h2')), koiPondTitle);
  assert.equal(coverHref(koiPond), `./${koiPondPreview}`);
  const horizon = [...walk(cards.at(-10))];
  assert.equal(text(horizon.find(node => node.tagName === 'h2')), horizonTitle);
  assert.equal(coverHref(horizon), `./${horizonPreview}`);
  const qiniandian = [...walk(cards.at(-11))];
  assert.equal(text(qiniandian.find(node => node.tagName === 'h2')), qiniandianTitle);
  assert.equal(coverHref(qiniandian), `./${qiniandianPreview}`);
  const chongqing = [...walk(cards.at(-12))];
  assert.equal(text(chongqing.find(node => node.tagName === 'h2')), chongqingTitle);
  assert.equal(coverHref(chongqing), `./${chongqingPreview}`);
  const agras = [...walk(cards.at(-13))];
  assert.equal(text(agras.find(node => node.tagName === 'h2')), agrasTitle);
  assert.equal(coverHref(agras), `./${agrasPreview}`);
  const offroad = [...walk(cards.at(-14))];
  assert.equal(text(offroad.find(node => node.tagName === 'h2')), offroadTitle);
  assert.equal(coverHref(offroad), `./${offroadPreview}`);
  const molten = [...walk(cards.at(-15))];
  assert.equal(text(molten.find(node => node.tagName === 'h2')), moltenTitle);
  assert.equal(coverHref(molten), `./${moltenPreview}`);
  const dataCenter = [...walk(cards.at(-16))];
  assert.equal(text(dataCenter.find(node => node.tagName === 'h2')), dataCenterTitle);
  assert.equal(coverHref(dataCenter), `./${dataCenterPreview}`);
  const starship = [...walk(cards.at(-17))];
  assert.equal(text(starship.find(node => node.tagName === 'h2')), starshipTitle);
  assert.equal(coverHref(starship), `./${starshipPreview}`);
  const rex = [...walk(cards.at(-18))];
  assert.equal(text(rex.find(node => node.tagName === 'h2')), rexTitle);
  assert.equal(coverHref(rex), `./${rexPreview}`);
  const spider = [...walk(cards.at(-19))];
  assert.equal(text(spider.find(node => node.tagName === 'h2')), spiderTitle);
  assert.equal(coverHref(spider), `./${spiderPreview}`);
  const traffic = [...walk(cards.at(-20))];
  assert.equal(text(traffic.find(node => node.tagName === 'h2')), trafficTitle);
  assert.equal(coverHref(traffic), `./${trafficPreview}`);
  const last = [...walk(cards.at(-21))];
  assert.equal(text(last.find(node => node.tagName === 'h2')), pianoTitle);
  assert.equal(coverHref(last), `./${pianoPreview}`);

  const previous = [...walk(cards.at(-22))];
  assert.equal(text(previous.find(node => node.tagName === 'h2')), shipyardTitle);
  assert.equal(coverHref(previous), `./${shipyardPreview}`);
  const town = [...walk(cards.at(-23))];
  assert.equal(text(town.find(node => node.tagName === 'h2')), townTitle);
  assert.equal(coverHref(town), `./${townPreview}`);
  const basilica = [...walk(cards.at(-24))];
  assert.equal(text(basilica.find(node => node.tagName === 'h2')), basilicaTitle);
  assert.equal(coverHref(basilica), `./${basilicaPreview}`);
  const rain = [...walk(cards.at(-25))];
  assert.equal(text(rain.find(node => node.tagName === 'h2')), rainTitle);
  assert.equal(coverHref(rain), `./${rainPreview}`);
  const keyboard = [...walk(cards.at(-26))];
  assert.equal(text(keyboard.find(node => node.tagName === 'h2')), keyboardTitle);
  assert.equal(coverHref(keyboard), `./${keyboardPreview}`);

  // 新卡片沿用全站统一的真实截图结构。
  for (const [card, dir, label] of [[cologneCathedral, 'cologne-cathedral', '科隆大教堂'], [airMail, 'air-mail-skyship', '浮空邮船'], [hongqiao, 'hongqiao-chunshi', '虹桥春市'], [celestia, 'genshin-celestia', '天空岛'], [marineRanch, 'offshore-marine-ranch', '风渔共生'], [sunsetCliffRv, 'sunset-cliff-rv-diorama', '黄昏海崖房车营地'], [suitcase, 'style-collector-suitcase', '画风收藏箱'], [wonderlight, 'wonderlight-voxel-park', '奇光乐园'], [koiPond, 'interactive-koi-pond', '锦鲤池'], [horizon, 'horizon-05-helicopter', '地平线 05'], [qiniandian, 'temple-of-heaven-qiniandian', '祈年殿'], [chongqing, 'chongqing-8d-rain-box', '重庆 8D'], [agras, 'agras-t50-teardown', 'AGRAS T50'], [offroad, 'offroad-expedition-4x4', '荒野行者'], [molten, 'molten-salt-tower', '熔盐塔式发电站'], [dataCenter, 'data-center-dashboard', '机房运行态势'], [starship, 'starship-atlas', '星舰档案'], [rex, 'tyrant-rex', '机械霸王龙'], [spider, 'spider-teardown', '机器人蜘蛛'], [traffic, 'smart-traffic-intersection', '路序'], [last, 'largo-piano', 'LARGO'], [previous, 'steel-tide-shipyard', '钢潮入海'], [town, 'songfeng-town', '松风镇']]) {
  const shot = card.find(node => node.tagName === 'img' && hasClass(node, 'project-shot'));
  assert.equal(attribute(shot, 'src'), `./assets/project-thumbnails/${dir}.webp`);
  assert.equal(attribute(shot, 'width'), '640');
  assert.equal(attribute(shot, 'height'), '360');
  assert.equal(attribute(shot, 'loading'), 'lazy');
  assert.equal(attribute(shot, 'decoding'), 'async');
  assert.ok(attribute(shot, 'alt').includes(label));
  const prompt = card.find(node => node.tagName === 'a' && hasClass(node, 'prompt-link'));
  assert.equal(attribute(prompt, 'href'), `https://github.com/fanhuayishiy/ai-demo/blob/main/${dir}/README.md`);
  }
});

test('README lists the same projects in the same order, newest last', () => {
  const rows = readme.split(/\r?\n/u).filter(line => line.startsWith('|') && /\| [a-z][\w-]+ \|/u.test(line));
  const expectedProjects = [...existingPreviews, ...appendedPreviews].map(preview => preview.split('/')[0]);
  assert.deepEqual(rows.map(row => /\| ([a-z][\w-]+) \|/u.exec(row)[1]), expectedProjects);
  const trailingPreviews = [cologneCathedralPreview, airMailPreview, hongqiaoPreview, celestiaPreview, marineRanchPreview, sunsetCliffRvPreview, suitcasePreview, wonderlightPreview, koiPondPreview, horizonPreview, qiniandianPreview, chongqingPreview, agrasPreview, offroadPreview, moltenPreview, dataCenterPreview, starshipPreview, rexPreview, spiderPreview, trafficPreview, pianoPreview, shipyardPreview, townPreview, basilicaPreview, rainPreview, keyboardPreview];
  for (const [index, preview] of trailingPreviews.entries()) {
    const project = preview.split('/')[0];
    const row = rows.at(-1 - index);
    const livePath = preview.replace(/index\.html$/u, '');
    assert.ok(row.includes(`[在线](https://fanhuayishiy.github.io/ai-demo/${livePath})`));
    assert.ok(row.includes(`[README](./${project}/README.md)`));
    assert.ok(row.includes(`./assets/project-thumbnails/${project}.webp`));
  }
});

test('README puts the newest overview immediately before the contribution instructions', () => {
  const headings = readme.split(/\r?\n/u).filter(line => line.startsWith('## '));
  const contributionIndex = headings.indexOf('## 新增项目');
  assert.ok(contributionIndex > 0);
  assert.equal(headings[contributionIndex - 1], `## cologne-cathedral — ${cologneCathedralTitle}`);
  assert.equal(headings[contributionIndex - 2], `## air-mail-skyship — ${airMailTitle}`);
  assert.equal(headings[contributionIndex - 3], `## hongqiao-chunshi — ${hongqiaoTitle}`);
  assert.equal(headings[contributionIndex - 4], `## genshin-celestia — ${celestiaTitle}`);
  assert.equal(headings[contributionIndex - 5], `## offshore-marine-ranch — ${marineRanchTitle}`);
  assert.equal(headings[contributionIndex - 6], `## sunset-cliff-rv-diorama — ${sunsetCliffRvTitle}`);
  assert.equal(headings[contributionIndex - 7], `## style-collector-suitcase — ${suitcaseTitle}`);
  assert.equal(headings[contributionIndex - 8], `## wonderlight-voxel-park — ${wonderlightTitle}`);
  assert.equal(headings[contributionIndex - 9], `## interactive-koi-pond — ${koiPondTitle}`);
  assert.equal(headings[contributionIndex - 10], `## horizon-05-helicopter — ${horizonTitle}`);
  assert.equal(headings[contributionIndex - 11], `## temple-of-heaven-qiniandian — ${qiniandianTitle}`);
  assert.equal(headings[contributionIndex - 12], `## chongqing-8d-rain-box — ${chongqingTitle}`);
  assert.equal(headings[contributionIndex - 13], `## agras-t50-teardown — ${agrasTitle}`);
  assert.equal(headings[contributionIndex - 14], `## offroad-expedition-4x4 — ${offroadTitle}`);
  assert.equal(headings[contributionIndex - 15], `## molten-salt-tower — ${moltenTitle}`);
  assert.equal(headings[contributionIndex - 16], `## data-center-dashboard — ${dataCenterTitle}`);
  assert.equal(headings[contributionIndex - 17], `## starship-atlas — ${starshipTitle}`);
  assert.ok(headings[contributionIndex - 18].startsWith('## tyrant-rex '));
  assert.ok(headings[contributionIndex - 19].startsWith('## spider-teardown '));
  assert.ok(headings[contributionIndex - 20].startsWith('## smart-traffic-intersection '));
  assert.ok(headings[contributionIndex - 21].startsWith('## largo-piano '));
  assert.ok(headings[contributionIndex - 22].startsWith('## steel-tide-shipyard '));
  const moltenStart = readme.indexOf('## molten-salt-tower ');
  const moltenOverview = readme.slice(moltenStart, readme.indexOf('## 新增项目', moltenStart));
  assert.ok(moltenOverview.includes('[在线预览](https://fanhuayishiy.github.io/ai-demo/molten-salt-tower/)'));
  assert.ok(moltenOverview.includes('[README（含主生成提示原文）](./molten-salt-tower/README.md)'));
  const dataCenterStart = readme.indexOf('## data-center-dashboard ');
  const dataCenterOverview = readme.slice(dataCenterStart, moltenStart);
  assert.ok(dataCenterOverview.includes('[在线预览](https://fanhuayishiy.github.io/ai-demo/data-center-dashboard/)'));
  assert.ok(dataCenterOverview.includes('[README（含主生成提示原文）](./data-center-dashboard/README.md)'));
  const starshipStart = readme.indexOf('## starship-atlas ');
  const starshipOverview = readme.slice(starshipStart, dataCenterStart);
  assert.ok(starshipOverview.includes('[在线预览](https://fanhuayishiy.github.io/ai-demo/starship-atlas/dist/)'));
  assert.ok(starshipOverview.includes('[README（含主生成提示原文）](./starship-atlas/README.md)'));
  const rexStart = readme.indexOf('## tyrant-rex ');
  const rexOverview = readme.slice(rexStart, starshipStart);
  assert.ok(rexOverview.includes('[在线预览](https://fanhuayishiy.github.io/ai-demo/tyrant-rex/dist/)'));
  assert.ok(rexOverview.includes('[README（含主生成提示原文）](./tyrant-rex/README.md)'));
  const spiderStart = readme.indexOf('## spider-teardown ');
  const spiderOverview = readme.slice(spiderStart, rexStart);
  for (const concept of ['八条尖足', '胫节', '爆炸拆解']) assert.ok(spiderOverview.includes(concept));
  assert.ok(spiderOverview.includes('[在线预览](https://fanhuayishiy.github.io/ai-demo/spider-teardown/dist/)'));
  assert.ok(spiderOverview.includes('[README（含主生成提示原文）](./spider-teardown/README.md)'));
  const trafficStart = readme.indexOf('## smart-traffic-intersection ');
  const trafficOverview = readme.slice(trafficStart, spiderStart);
  for (const concept of ['调整绿灯', '行人过街', '并行', '倒计时']) assert.ok(trafficOverview.includes(concept));
  assert.ok(trafficOverview.includes('[在线预览](https://fanhuayishiy.github.io/ai-demo/smart-traffic-intersection/dist/)'));
  assert.ok(trafficOverview.includes('[README（含主生成提示原文）](./smart-traffic-intersection/README.md)'));
  const overviewStart = readme.indexOf('## largo-piano ');
  const overview = readme.slice(overviewStart, trafficStart);
  for (const concept of ['88 键', '提前展示', '全曲进度', '小星星', '欢乐颂']) assert.ok(overview.includes(concept));
  assert.ok(overview.includes('[在线预览](https://fanhuayishiy.github.io/ai-demo/largo-piano/)'));
  assert.ok(overview.includes('[README（含主生成提示原文）](./largo-piano/README.md)'));
  const shipyardStart = readme.indexOf('## steel-tide-shipyard ');
  const shipyardOverview = readme.slice(shipyardStart, readme.indexOf('## largo-piano ', shipyardStart));
  for (const concept of ['B-07', '注水出坞', '昼夜循环', '离线']) assert.ok(shipyardOverview.includes(concept));
  assert.ok(shipyardOverview.includes('[在线预览](https://fanhuayishiy.github.io/ai-demo/steel-tide-shipyard/dist/)'));
  assert.ok(shipyardOverview.includes('[README（含主生成提示原文）](./steel-tide-shipyard/README.md)'));
});

test('README retains the town overview directly before the shipyard', () => {
  const headings = readme.split(/\r?\n/u).filter(line => line.startsWith('## '));
  const townIndex = headings.findIndex(heading => heading.startsWith('## songfeng-town '));
  assert.ok(headings[townIndex + 1].startsWith('## steel-tide-shipyard '));
  assert.ok(headings[townIndex - 1].startsWith('## sagrada-familia '));
  const overviewStart = readme.indexOf('## songfeng-town ');
  const overview = readme.slice(overviewStart, readme.indexOf('## steel-tide-shipyard ', overviewStart));
  assert.match(overview, /WASD/u);
  assert.match(overview, /按 E 互动/u);
  assert.match(overview, /模型全部程序生成/u);
  assert.ok(overview.includes('[在线预览](https://fanhuayishiy.github.io/ai-demo/songfeng-town/dist/)'));
  assert.ok(overview.includes('[README（含主生成提示原文）](./songfeng-town/README.md)'));
});

test('README retains the basilica overview directly before the town', () => {
  const headings = readme.split(/\r?\n/u).filter(line => line.startsWith('## '));
  const basilicaIndex = headings.findIndex(heading => heading.startsWith('## sagrada-familia '));
  assert.ok(headings[basilicaIndex + 1].startsWith('## songfeng-town '));
  assert.ok(headings[basilicaIndex - 1].startsWith('## cyber-rain-district '));
  const overviewStart = readme.indexOf('## sagrada-familia ');
  const overview = readme.slice(overviewStart, readme.indexOf('## songfeng-town ', overviewStart));
  assert.match(overview, /1882—2026/u);
  assert.match(overview, /蓝调夜景/u);
  assert.match(overview, /18 塔规划全貌/u);
  assert.ok(overview.includes('[在线预览](https://fanhuayishiy.github.io/ai-demo/sagrada-familia/)'));
  assert.ok(overview.includes('[README（含主生成提示原文）](./sagrada-familia/README.md)'));
});

test('town publication includes the original request and real local static assets', () => {
  const projectReadme = readFileSync(new URL('../songfeng-town/README.md', import.meta.url), 'utf8');
  const entry = readFileSync(new URL('../songfeng-town/dist/index.html', import.meta.url), 'utf8');
  assert.match(projectReadme, /## 主生成提示（原文）/u);
  assert.ok(projectReadme.includes('请帮我制作一个可在浏览器中游玩的 3D 体素小镇'));
  assert.ok(projectReadme.includes('先确保移动、碰撞、镜头和互动正常，再完善画面'));
  for (const pattern of [/src="(\.\/assets\/[^"]+\.js)"/u, /href="(\.\/assets\/[^"]+\.css)"/u]) {
    const match = pattern.exec(entry);
    assert.ok(match, 'built entry must use relative bundled assets');
    assert.ok(readFileSync(new URL(`../songfeng-town/dist/${match[1]}`, import.meta.url)).length > 100);
  }
  assert.doesNotMatch(entry, /src="https?:/u);
});

test('README retains the rain district overview directly before the basilica', () => {
  const headings = readme.split(/\r?\n/u).filter(line => line.startsWith('## '));
  const rainIndex = headings.findIndex(heading => heading.startsWith('## cyber-rain-district '));
  assert.ok(rainIndex > 0);
  assert.ok(headings[rainIndex + 1].startsWith('## sagrada-familia '));
  assert.ok(headings[rainIndex - 1].startsWith('## atelier-104 '));
  const overviewStart = readme.indexOf('## cyber-rain-district ');
  const overview = readme.slice(overviewStart, readme.indexOf('## sagrada-familia ', overviewStart));
  assert.match(overview, /WebGL 2/u);
  assert.match(overview, /积水倒影/u);
  assert.match(overview, /\[在线预览\]\(https:\/\/fanhuayishiy\.github\.io\/ai-demo\/cyber-rain-district\/\)/u);
  assert.ok(overview.includes('[README（含主生成提示原文）](./cyber-rain-district/README.md)'));
});

test('README retains the keyboard overview directly before the rain district', () => {
  const headings = readme.split(/\r?\n/u).filter(line => line.startsWith('## '));
  const rainIndex = headings.findIndex(heading => heading.startsWith('## cyber-rain-district '));
  assert.ok(rainIndex > 0);
  assert.ok(headings[rainIndex - 1].startsWith('## atelier-104 '));
  assert.ok(headings[rainIndex - 2].startsWith('## miniature-port '));
  const overviewStart = readme.indexOf('## atelier-104 ');
  const overview = readme.slice(overviewStart, readme.indexOf('## cyber-rain-district ', overviewStart));
  assert.match(overview, /104 键模型/u);
  assert.match(overview, /检测真实键盘/u);
  assert.match(overview, /\[在线预览\]\(https:\/\/fanhuayishiy\.github\.io\/ai-demo\/atelier-104\/dist\/\)/u);
  assert.ok(overview.includes('[README（含主生成提示原文）](./atelier-104/README.md)'));
});

test('README keeps the previous newest overview intact directly before the new one', () => {
  const headings = readme.split(/\r?\n/u).filter(line => line.startsWith('## '));
  const cubeIndex = headings.findIndex(heading => heading.startsWith('## rubiks-cube-lab '));
  assert.ok(cubeIndex > 0);
  assert.ok(headings[cubeIndex + 1].startsWith('## miniature-port '));
  const overviewStart = readme.indexOf('## rubiks-cube-lab ');
  const overview = readme.slice(overviewStart, readme.indexOf('## miniature-port ', overviewStart));
  assert.match(overview, /魔方|CUBE|LAB/u);
  assert.match(overview, /\[在线预览\]\(https:\/\/fanhuayishiy\.github\.io\/ai-demo\/rubiks-cube-lab\/\)/u);
  assert.ok(overview.includes('[README（含主生成提示原文）](./rubiks-cube-lab/README.md)'));
});

test('README keeps the Roadster overview directly before the Ocean overview', () => {
  const headings = readme.split(/\r?\n/u).filter(line => line.startsWith('## '));
  const roadsterIndex = headings.findIndex(heading => heading.startsWith('## roadster-escape-toll '));
  assert.ok(roadsterIndex > 0);
  assert.ok(headings[roadsterIndex + 1].startsWith('## ocean-shallows '));
  const overviewStart = readme.indexOf('## roadster-escape-toll ');
  const overview = readme.slice(overviewStart, readme.indexOf('## ocean-shallows ', overviewStart));
  assert.match(overview, /冷气推进器/u);
  assert.match(overview, /按高度返还冷气/u);
  assert.match(overview, /空中翻滚/u);
  assert.doesNotMatch(overview, /烧完不补/u);
  assert.match(overview, /车模参考官方渲染图制作/u);
  assert.doesNotMatch(overview, /1:1/u);
  assert.ok(overview.includes('(./roadster-escape-toll/docs/official-render-compare.png)'));
});

test('README keeps the FIRELINK overview directly before the Roadster overview', () => {
  const headings = readme.split(/\r?\n/u).filter(line => line.startsWith('## '));
  const fireIndex = headings.indexOf('## modular-fire-response — FIRELINK 分布式智能消防');
  assert.ok(fireIndex > 0);
  assert.ok(headings[fireIndex + 1].startsWith('## roadster-escape-toll '));
  const overviewStart = readme.indexOf('## modular-fire-response ');
  const overview = readme.slice(overviewStart, readme.indexOf('## roadster-escape-toll ', overviewStart));
  assert.match(overview, /概念/u);
  assert.match(overview, /重载无人机物资投送/u);
  assert.match(overview, /不用于实际救援决策/u);
  assert.ok(overview.includes('(./modular-fire-response/docs/RECREATE_PROMPT.zh-CN.md)'));
});

test('new project README declares the original prompt unverifiable and supplies a separate reproduction prompt', () => {
  const projectReadme = readFileSync(new URL('../miniature-port/README.md', import.meta.url), 'utf8');
  assert.match(projectReadme, /## 主生成提示（原文）/u);
  assert.match(projectReadme, /原文未能核验/u);
  assert.match(projectReadme, /## 一键复现提示词/u);
  assert.match(projectReadme, /不是历史原文/u);
  for (const verbatim of ['优化一下性能，当前太卡了', '还是很卡而且很糊，优化到60fps', '提交到https://github.com/fanhuayishiy/ai-demo上']) {
    assert.ok(projectReadme.includes(verbatim), `可逐字核验的请求缺失：${verbatim}`);
  }
});

test('basilica publication includes the original request and distinguishes historical progress from the planned completion', () => {
  const projectReadme = readFileSync(new URL('../sagrada-familia/README.md', import.meta.url), 'utf8');
  const preview = readFileSync(new URL('../sagrada-familia/index.html', import.meta.url), 'utf8');
  assert.match(projectReadme, /## 主生成提示（原文）/u);
  assert.ok(projectReadme.includes('默认为蓝调，整体再对一下'));
  assert.ok(projectReadme.includes('2026 年指耶稣塔外部落成'));
  assert.ok(projectReadme.includes('并非测绘模型'));
  assert.match(preview, /<body class="night">/u);
  assert.match(preview, /night=1,nightTarget=1/u);
  assert.match(preview, /id="year" min="1882" max="2026" step="1"/u);
});

test('qiniandian publication records AI model info, verbatim prompt, and local relative assets', () => {
  const projectReadme = readFileSync(new URL('../temple-of-heaven-qiniandian/README.md', import.meta.url), 'utf8');
  const entry = readFileSync(new URL('../temple-of-heaven-qiniandian/dist/index.html', import.meta.url), 'utf8');
  assert.match(projectReadme, /## 生成模型信息/u);
  assert.ok(projectReadme.includes('Gemini 4 Neon'));
  assert.match(projectReadme, /## 主生成提示（原文）/u);
  assert.ok(projectReadme.includes('请用 TypeScript + Three.js 创建完整可运行的北京天坛祈年殿 WebGL 项目'));
  for (const pattern of [/src="(\.\/assets\/[^"]+\.js)"/u, /href="(\.\/assets\/[^"]+\.css)"/u]) {
    const match = pattern.exec(entry);
    assert.ok(match, 'built entry must use relative bundled assets');
    assert.ok(readFileSync(new URL(`../temple-of-heaven-qiniandian/dist/${match[1]}`, import.meta.url)).length > 100);
  }
  assert.doesNotMatch(entry, /src="https?:/u);

  const cardNodes = cardByTitle(qiniandianTitle);
  const tagText = text(cardNodes.find(node => hasClass(node, 'tag')));
  assert.ok(tagText.includes('GEMINI 4 NEON'), 'Qiniandian card tag must include AI model info');
  const cardDesc = text(cardNodes.find(node => node.tagName === 'p'));
  assert.ok(cardDesc.includes('Gemini 4 Neon'), 'Qiniandian card summary must include AI model info');
});

test('horizon-05-helicopter publication records AI model info, verbatim prompt, and offline single-file HTML', () => {
  const projectReadme = readFileSync(new URL('../horizon-05-helicopter/README.md', import.meta.url), 'utf8');
  const entry = readFileSync(new URL('../horizon-05-helicopter/index.html', import.meta.url), 'utf8');
  assert.match(projectReadme, /## 生成模型信息/u);
  assert.ok(projectReadme.includes('Gemini 4 Neon'));
  assert.match(projectReadme, /## 主生成提示（原文）/u);
  assert.ok(projectReadme.includes('用 Three.js 和 WebGL，在单个 HTML 文件中创建一个细节丰富的现代直升机交互式 3D 场景'));
  assert.ok(entry.length > 500000, 'single-file entry must embed Three.js runtime for offline use');
  assert.doesNotMatch(entry, /src="https?:/u);

  const cardNodes = cardByTitle(horizonTitle);
  const tagText = text(cardNodes.find(node => hasClass(node, 'tag')));
  assert.ok(tagText.includes('GEMINI 4 NEON'), 'Horizon 05 card tag must include AI model info');
  const cardDesc = text(cardNodes.find(node => node.tagName === 'p'));
  assert.ok(cardDesc.includes('Gemini 4 Neon'), 'Horizon 05 card summary must include AI model info');
});

test('koi pond publication records AI model info, verbatim prompt, and local relative assets', () => {
  const projectReadme = readFileSync(new URL('../interactive-koi-pond/README.md', import.meta.url), 'utf8');
  const entry = readFileSync(new URL('../interactive-koi-pond/dist/index.html', import.meta.url), 'utf8');
  assert.match(projectReadme, /## 生成模型信息/u);
  assert.ok(projectReadme.includes('Gemini 4 Neon'));
  assert.match(projectReadme, /## 主生成提示（原文）/u);
  assert.ok(projectReadme.includes('使用 Three.js + WebGL 构建一个精美的全屏互动锦鲤池'));
  for (const pattern of [/src="(\.\/assets\/[^"]+\.js)"/u, /href="(\.\/assets\/[^"]+\.css)"/u]) {
    const match = pattern.exec(entry);
    assert.ok(match, 'built entry must use relative bundled assets');
    assert.ok(readFileSync(new URL(`../interactive-koi-pond/dist/${match[1]}`, import.meta.url)).length > 100);
  }
  assert.doesNotMatch(entry, /src="https?:/u);

  const cardNodes = cardByTitle(koiPondTitle);
  const tagText = text(cardNodes.find(node => hasClass(node, 'tag')));
  assert.ok(tagText.includes('GEMINI 4 NEON'), 'Koi Pond card tag must include AI model info');
  const cardDesc = text(cardNodes.find(node => node.tagName === 'p'));
  assert.ok(cardDesc.includes('Gemini 4 Neon'), 'Koi Pond card summary must include AI model info');
});

test('wonderlight-voxel-park publication records AI model info, verbatim prompt, and offline single-file HTML', () => {
  const projectReadme = readFileSync(new URL('../wonderlight-voxel-park/README.md', import.meta.url), 'utf8');
  const entry = readFileSync(new URL('../wonderlight-voxel-park/index.html', import.meta.url), 'utf8');
  assert.match(projectReadme, /## 生成模型信息/u);
  assert.ok(projectReadme.includes('Gemini 4 Neon'));
  assert.match(projectReadme, /## 主生成提示（原文）/u);
  assert.ok(projectReadme.includes('使用 Three.js，在漂浮岛上打造名为 Wonderlight 的互动 3D 像素风游乐园'));
  assert.ok(entry.length > 500000, 'single-file entry must embed Three.js runtime for offline use');
  assert.doesNotMatch(entry, /src="https?:/u);

  const cardNodes = cardByTitle(wonderlightTitle);
  const tagText = text(cardNodes.find(node => hasClass(node, 'tag')));
  assert.ok(tagText.includes('GEMINI 4 NEON'), 'Wonderlight card tag must include AI model info');
  const cardDesc = text(cardNodes.find(node => node.tagName === 'p'));
  assert.ok(cardDesc.includes('Gemini 4 Neon'), 'Wonderlight card summary must include AI model info');
});

test('style-collector-suitcase publication records AI model info, verbatim prompt, and local relative assets', () => {
  const projectReadme = readFileSync(new URL('../style-collector-suitcase/README.md', import.meta.url), 'utf8');
  const entry = readFileSync(new URL('../style-collector-suitcase/dist/index.html', import.meta.url), 'utf8');
  assert.match(projectReadme, /## 生成模型信息/u);
  assert.ok(projectReadme.includes('Gemini 4 Neon'));
  assert.match(projectReadme, /## 主生成提示（原文）/u);
  assert.ok(projectReadme.includes('请制作一件完整、精致、可交互的3D艺术作品：《画风收藏箱》。'));
  for (const pattern of [/src="(\.\/assets\/[^"]+\.js)"/u, /href="(\.\/assets\/[^"]+\.css)"/u]) {
    const match = pattern.exec(entry);
    assert.ok(match, 'built entry must use relative bundled assets');
    assert.ok(readFileSync(new URL(`../style-collector-suitcase/dist/${match[1]}`, import.meta.url)).length > 100);
  }
  assert.doesNotMatch(entry, /src="https?:/u);

  const cardNodes = cardByTitle(suitcaseTitle);
  const tagText = text(cardNodes.find(node => hasClass(node, 'tag')));
  assert.ok(tagText.includes('GEMINI 4 NEON'), 'Style Collector Suitcase card tag must include AI model info');
  const cardDesc = text(cardNodes.find(node => node.tagName === 'p'));
  assert.ok(cardDesc.includes('Gemini 4 Neon'), 'Style Collector Suitcase card summary must include AI model info');
});

test('sunset-cliff-rv-diorama publication records AI model info, verbatim prompt, and local relative assets', () => {
  const projectReadme = readFileSync(new URL('../sunset-cliff-rv-diorama/README.md', import.meta.url), 'utf8');
  const entry = readFileSync(new URL('../sunset-cliff-rv-diorama/dist/index.html', import.meta.url), 'utf8');
  assert.match(projectReadme, /## 生成模型信息/u);
  assert.ok(projectReadme.includes('Gemini 4 Neon'));
  assert.match(projectReadme, /## 主生成提示（原文）/u);
  assert.ok(projectReadme.includes('请制作一个黄昏海崖房车营地小场景'));
  const jsMatch = /src="(\.\/assets\/[^"]+\.js)"/u.exec(entry);
  assert.ok(jsMatch, 'built entry must use relative bundled JS asset');
  assert.ok(readFileSync(new URL(`../sunset-cliff-rv-diorama/dist/${jsMatch[1]}`, import.meta.url)).length > 100);
  assert.doesNotMatch(entry, /src="https?:/u);

  const cardNodes = cardByTitle(sunsetCliffRvTitle);
  const tagText = text(cardNodes.find(node => hasClass(node, 'tag')));
  assert.ok(tagText.includes('GEMINI 4 NEON'), 'Sunset Cliff RV card tag must include AI model info');
  const cardDesc = text(cardNodes.find(node => node.tagName === 'p'));
  assert.ok(cardDesc.includes('Gemini 4 Neon'), 'Sunset Cliff RV card summary must include AI model info');
});

test('offshore-marine-ranch publication records AI model info, verbatim prompt, and offline single-file HTML', () => {
  const projectReadme = readFileSync(new URL('../offshore-marine-ranch/README.md', import.meta.url), 'utf8');
  const entry = readFileSync(new URL('../offshore-marine-ranch/index.html', import.meta.url), 'utf8');
  assert.match(projectReadme, /## 生成模型信息/u);
  assert.ok(projectReadme.includes('Gemini 4 Neon'));
  assert.match(projectReadme, /## 主生成提示（原文）/u);
  assert.ok(projectReadme.includes('用 Three.js 在单个 HTML 文件里做一件正方形海洋立体剖面沙盘'));
  assert.ok(entry.length > 500000, 'single-file entry must embed Three.js runtime for offline use');
  assert.doesNotMatch(entry, /src="https?:/u);

  const cardNodes = cardByTitle(marineRanchTitle);
  const tagText = text(cardNodes.find(node => hasClass(node, 'tag')));
  assert.ok(tagText.includes('GEMINI 4 NEON'), 'Marine Ranch card tag must include AI model info');
  const cardDesc = text(cardNodes.find(node => node.tagName === 'p'));
  assert.ok(cardDesc.includes('Gemini 4 Neon'), 'Marine Ranch card summary must include AI model info');
});

test('genshin-celestia publication records AI model info, verbatim prompt, and offline single-file HTML', () => {
  const projectReadme = readFileSync(new URL('../genshin-celestia/README.md', import.meta.url), 'utf8');
  const entry = readFileSync(new URL('../genshin-celestia/index.html', import.meta.url), 'utf8');
  assert.match(projectReadme, /## 生成模型信息/u);
  assert.ok(projectReadme.includes('Gemini 4 Neon'));
  assert.match(projectReadme, /## 主生成提示（原文）/u);
  assert.ok(projectReadme.includes('使用 Three.js + TypeScript + WebGL，高度还原《原神》天空岛（Celestia）的标志性外观'));
  assert.ok(entry.length > 500000, 'single-file entry must embed Three.js runtime for offline use');
  assert.doesNotMatch(entry, /src="https?:/u);

  const cardNodes = cardByTitle(celestiaTitle);
  const tagText = text(cardNodes.find(node => hasClass(node, 'tag')));
  assert.ok(tagText.includes('GEMINI 4 NEON'), 'Celestia card tag must include AI model info');
  const cardDesc = text(cardNodes.find(node => node.tagName === 'p'));
  assert.ok(cardDesc.includes('Gemini 4 Neon'), 'Celestia card summary must include AI model info');
});

test('hongqiao-chunshi publication records AI model info, verbatim prompt, local relative assets, and offline single-file HTML', () => {
  const projectReadme = readFileSync(new URL('../hongqiao-chunshi/README.md', import.meta.url), 'utf8');
  const entry = readFileSync(new URL('../hongqiao-chunshi/dist/index.html', import.meta.url), 'utf8');
  const standalone = readFileSync(new URL('../hongqiao-chunshi/dist/虹桥春市.html', import.meta.url), 'utf8');
  assert.match(projectReadme, /## 生成模型信息/u);
  assert.ok(projectReadme.includes('Gemini 4 Neon'));
  assert.match(projectReadme, /## 主生成提示（原文）/u);
  assert.ok(projectReadme.includes('以《清明上河图》中虹桥及周边市井舟运的场景为创作原型'));
  for (const pattern of [/src="(\.\/assets\/[^"]+\.js)"/u, /href="(\.\/assets\/[^"]+\.css)"/u]) {
    const match = pattern.exec(entry);
    assert.ok(match, 'built entry must use relative bundled assets');
    assert.ok(readFileSync(new URL(`../hongqiao-chunshi/dist/${match[1]}`, import.meta.url)).length > 100);
  }
  assert.doesNotMatch(entry, /src="https?:/u);
  assert.ok(standalone.length > 500000, 'standalone single-file HTML must embed Three.js runtime for offline use');
  assert.doesNotMatch(standalone, /src="https?:/u);

  const cardNodes = cardByTitle(hongqiaoTitle);
  const tagText = text(cardNodes.find(node => hasClass(node, 'tag')));
  assert.ok(tagText.includes('GEMINI 4 NEON'), 'Hongqiao Chunshi card tag must include AI model info');
  const cardDesc = text(cardNodes.find(node => node.tagName === 'p'));
  assert.ok(cardDesc.includes('Gemini 4 Neon'), 'Hongqiao Chunshi card summary must include AI model info');
});

test('air-mail-skyship publication records AI model info, verbatim prompt, and zero-dependency single-file HTML', () => {
  const projectReadme = readFileSync(new URL('../air-mail-skyship/README.md', import.meta.url), 'utf8');
  const entry = readFileSync(new URL('../air-mail-skyship/index.html', import.meta.url), 'utf8');
  assert.match(projectReadme, /## 生成模型信息/u);
  assert.ok(projectReadme.includes('Gemini 4 Neon'));
  assert.match(projectReadme, /## 主生成提示（原文）/u);
  assert.ok(projectReadme.includes('生成主题《Air Mail 浮空邮船》。仅用原生HTML+CSS+JavaScript实现，无任何外部库、图片和字体，可直接浏览器运行。'));
  assert.ok(entry.length > 30000, 'single-file entry must contain complete native WebGL scene');
  assert.doesNotMatch(entry, /(?:src|href)="https?:/u);

  const cardNodes = cardByTitle(airMailTitle);
  const tagText = text(cardNodes.find(node => hasClass(node, 'tag')));
  assert.ok(tagText.includes('GEMINI 4 NEON'), 'Air Mail card tag must include AI model info');
  const cardDesc = text(cardNodes.find(node => node.tagName === 'p'));
  assert.ok(cardDesc.includes('Gemini 4 Neon'), 'Air Mail card summary must include AI model info');
});
