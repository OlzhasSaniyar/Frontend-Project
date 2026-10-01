import Header from './components/layout/Header/Header';
import Footer from './components/layout/Footer/Footer';
import Container from './components/ui/Container/Container';
import Panel from './components/ui/Panel/Panel';
import LinkGrid from './components/ui/LinkGrid/LinkGrid';
import HeroSection from './components/sections/HeroSection/HeroSection';
import StatsSection from './components/sections/StatsSection/StatsSection';
import WikiSection from './components/sections/WikiSection/WikiSection';
import CommentsSection from './components/sections/CommentsSection/CommentsSection';
import { navItems, socialLinks, currentUser, stats, latestPost, logo } from './data/site';
import { items, categories } from './data/items';
import { comments } from './data/comments';
import { aboutText, guides, locations, mechanics, npcs, bosses } from './data/portals';

function App() {
  return (
    <>
      <Header logo={logo} navItems={navItems} user={currentUser} buttonText="Войти" />
      <main>
        <Container maxWidth={1400}>
          <div className="portal-grid">
            <HeroSection
              heading="ELIZA;BETH: вики и девлог"
              subheading="Предметы, боссы и заметки о разработке 2D метроидвании в одном месте"
              buttonText="Читать девлог"
            />
            <Panel title="Об игре" subtitle="Руководства и быстрый старт" span={8}>
              <p className="about-text">{aboutText}</p>
              <LinkGrid items={guides} columns={4} />
            </Panel>
            <StatsSection stats={stats} />
            <Panel title="Локации" subtitle="Зоны мира" span={5}>
              <LinkGrid items={locations} columns={2} />
            </Panel>
            <Panel title="Механики" span={3}>
              <LinkGrid items={mechanics} columns={1} />
            </Panel>
            <CommentsSection postTitle={latestPost.title} comments={comments} />
            <Panel title="Персонажи" subtitle="Кого встретить в мире" span={5}>
              <LinkGrid items={npcs} columns={2} />
            </Panel>
            <Panel title="Боссы" subtitle="Все схватки по порядку" span={7}>
              <LinkGrid items={bosses} columns={3} />
            </Panel>
            <WikiSection items={items} categories={categories} />
          </div>
        </Container>
      </main>
      <Footer logo={logo} copyrightText="© 2026 Pixel Depths. Все права защищены" socialLinks={socialLinks} />
    </>
  );
}

export default App;
