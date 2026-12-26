import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Box from '@src/components/Box/Box';
import Text from '@src/components/Text/Text';
import Icon from '@src/components/Icon/Icon';
import Image from '@src/components/Image/Image';
import Link from '@src/components/Link/Link';
import Button from '@src/components/Button/Button';
import { profile } from '@src/data/profile';
import {
  formatRelativeDate,
  GitHubRepoSummary,
  GitHubUserSummary,
} from '@src/services/github';
import { useTheme } from '@src/theme/ThemeProvider';

type TabKey = 'projects' | 'timeline' | 'stack' | 'about';

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  PHP: '#4F5D95',
  Python: '#3572A5',
  HTML: '#E34C26',
  CSS: '#563D7C',
  'C#': '#178600',
  'C++': '#F34B7D',
  Dart: '#00B4AB',
};

const scrollRevealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.28, ease: 'easeOut' as const },
};

interface FeedProps {
  children: React.ReactNode;
}

export default function Feed({ children }: FeedProps) {
  return (
    <Box
      tag="section"
      styleSheet={{
        width: '100%',
        flex: 1,
      }}
    >
      {children}
    </Box>
  );
}

interface FeedHeaderProps {
  githubUser?: GitHubUserSummary | null;
}

Feed.Header = function FeedHeader({ githubUser }: FeedHeaderProps) {
  const theme = useTheme();
  const avatarSrc = githubUser?.avatarUrl || profile.avatarUrl;
  const locationText = githubUser?.location || profile.location;

  return (
    <Box
      styleSheet={{
        paddingHorizontal: '20px',
        paddingBottom: '16px',
      }}
    >
      {/* Avatar sobreposto + botões em pílula */}
      <Box
        styleSheet={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginTop: { xs: '-48px', sm: '-67px' },
          marginBottom: '12px',
        }}
      >
        <Image
          styleSheet={{
            width: { xs: '96px', sm: '134px' },
            height: { xs: '96px', sm: '134px' },
            borderRadius: '9999px',
            border: `4px solid ${theme.surface.page}`,
            backgroundColor: theme.surface.page,
            objectFit: 'cover',
          }}
          src={avatarSrc}
          alt={`Foto de perfil de ${profile.name}`}
        />

        <Box
          styleSheet={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: '8px',
            paddingBottom: '4px',
          }}
        >
          <Button.Base
            href={profile.socials.linkedin}
            aria-label="LinkedIn"
            styleSheet={{
              height: '36px',
              paddingHorizontal: '16px',
              borderRadius: '9999px',
              border: `1px solid ${theme.surface.borderStrong}`,
              color: theme.surface.textPrimary,
              fontSize: '14px',
              fontWeight: '700',
              alignItems: 'center',
              justifyContent: 'center',
              hover: { backgroundColor: theme.surface.hoverRow },
            }}
          >
            LinkedIn
          </Button.Base>

          <Button.Base
            href={profile.socials.github}
            aria-label="GitHub"
            styleSheet={{
              height: '36px',
              paddingHorizontal: '18px',
              borderRadius: '9999px',
              backgroundColor: theme.surface.accent,
              color: '#FFFFFF',
              fontSize: '14px',
              fontWeight: '700',
              alignItems: 'center',
              justifyContent: 'center',
              hover: { backgroundColor: theme.surface.accentHover },
            }}
          >
            GitHub
          </Button.Base>
        </Box>
      </Box>

      {/* Nome e @handle */}
      <Box styleSheet={{ marginBottom: '10px' }}>
        <Text
          tag="h1"
          styleSheet={{
            color: theme.surface.textPrimary,
            fontSize: '20px',
            fontWeight: '800',
            lineHeight: '1.25',
          }}
        >
          {profile.name}
        </Text>
        <Text
          styleSheet={{
            color: theme.surface.textSecondary,
            fontSize: '14px',
            lineHeight: '1.35',
          }}
        >
          @{profile.username}
        </Text>
      </Box>

      {/* Bio */}
      <Text
        styleSheet={{
          color: theme.surface.textPrimary,
          fontSize: '15px',
          lineHeight: '1.45',
          marginBottom: '12px',
        }}
      >
        {profile.shortBio}
      </Text>

      {/* Metadados */}
      <Box
        styleSheet={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          columnGap: '14px',
          rowGap: '4px',
          marginBottom: '12px',
        }}
      >
        <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '14px' }}>
          {profile.role}
        </Text>
        <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '14px' }}>
          {locationText}
        </Text>
      </Box>

      {/* Contadores dinâmicos do GitHub no estilo X */}
      <Box
        styleSheet={{
          flexDirection: 'row',
          gap: '18px',
          alignItems: 'center',
          flexWrap: 'wrap',
        }}
      >
        {githubUser ? (
          <>
            <Box styleSheet={{ flexDirection: 'row', gap: '4px', alignItems: 'baseline' }}>
              <Text styleSheet={{ color: theme.surface.textPrimary, fontSize: '14px', fontWeight: '700' }}>
                {githubUser.publicRepos}
              </Text>
              <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '14px' }}>
                Repositórios
              </Text>
            </Box>
            <Box styleSheet={{ flexDirection: 'row', gap: '4px', alignItems: 'baseline' }}>
              <Text styleSheet={{ color: theme.surface.textPrimary, fontSize: '14px', fontWeight: '700' }}>
                {githubUser.followers}
              </Text>
              <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '14px' }}>
                Seguidores
              </Text>
            </Box>
            <Box styleSheet={{ flexDirection: 'row', gap: '4px', alignItems: 'baseline' }}>
              <Text styleSheet={{ color: theme.surface.textPrimary, fontSize: '14px', fontWeight: '700' }}>
                {githubUser.following}
              </Text>
              <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '14px' }}>
                Seguindo
              </Text>
            </Box>
          </>
        ) : (
          <>
            <Box styleSheet={{ flexDirection: 'row', gap: '4px', alignItems: 'baseline' }}>
              <Text styleSheet={{ color: theme.surface.textPrimary, fontSize: '14px', fontWeight: '700' }}>
                {profile.projects.length}
              </Text>
              <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '14px' }}>
                Projetos
              </Text>
            </Box>
            <Box styleSheet={{ flexDirection: 'row', gap: '4px', alignItems: 'baseline' }}>
              <Text styleSheet={{ color: theme.surface.textPrimary, fontSize: '14px', fontWeight: '700' }}>
                {profile.coreStack.length}
              </Text>
              <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '14px' }}>
                Tecnologias
              </Text>
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
};

interface FeedTimelineProps {
  repos: GitHubRepoSummary[];
}

Feed.Timeline = function FeedTimeline({ repos }: FeedTimelineProps) {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState<TabKey>('timeline');

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'timeline', label: 'Trajetória' },
    { key: 'projects', label: 'Projetos' },
    { key: 'stack', label: 'Stack' },
    { key: 'about', label: 'Sobre' },
  ];

  return (
    <Box>
      {/* Abas estilo X */}
      <Box
        tag="nav"
        aria-label="Seções do perfil"
        styleSheet={{
          flexDirection: 'row',
          borderBottom: `1px solid ${theme.surface.border}`,
        }}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <Button.Base
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              styleSheet={{
                flex: 1,
                height: '53px',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                hover: { backgroundColor: theme.surface.hoverRow },
              }}
            >
              <Text
                tag="span"
                styleSheet={{
                  color: isActive ? theme.surface.textPrimary : theme.surface.textSecondary,
                  fontSize: '14px',
                  fontWeight: isActive ? '700' : '500',
                }}
              >
                {tab.label}
              </Text>
              {isActive && (
                <motion.div
                  layoutId="active-tab-indicator"
                  transition={{ type: 'spring', stiffness: 520, damping: 38 }}
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    width: '56px',
                    height: '4px',
                    borderRadius: '9999px',
                    backgroundColor: theme.surface.accent,
                  }}
                />
              )}
            </Button.Base>
          );
        })}
      </Box>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
        >
          {activeTab === 'projects' && <Feed.Projects repos={repos} />}
          {activeTab === 'timeline' && <Feed.CareerTimeline />}
          {activeTab === 'stack' && <Feed.Stack />}
          {activeTab === 'about' && <Feed.About />}
        </motion.div>
      </AnimatePresence>
    </Box>
  );
};

Feed.Projects = function FeedProjects({ repos }: { repos: GitHubRepoSummary[] }) {
  const theme = useTheme();
  const [showMoreRepos, setShowMoreRepos] = useState(false);

  const repoMap = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
  const featuredSlugs = new Set(
    profile.projects.map((p) => p.repoUrl.split('/').pop()?.toLowerCase() || '')
  );
  featuredSlugs.add('drop-qi');

  const extraRepos = repos
    .filter((r) => !featuredSlugs.has(r.name.toLowerCase()) && Boolean(r.description))
    .slice(0, 6);

  const visibleExtraRepos = showMoreRepos ? extraRepos : extraRepos.slice(0, 3);

  return (
    <Box>
      {/* Projetos em destaque */}
      {profile.projects.map((project) => {
        const repoSlug = project.repoUrl.split('/').pop()?.toLowerCase() || '';
        const liveRepo = repoMap.get(repoSlug);
        const displayDomain = project.demoUrl
          ? project.demoUrl.replace(/^https?:\/\//, '')
          : `github.com/${profile.username}`;
        const updatedLabel = liveRepo?.pushedAt ? formatRelativeDate(liveRepo.pushedAt) : 'Destaque';

        return (
          <motion.div key={project.id} {...scrollRevealProps}>
          <Box
            tag="article"
            styleSheet={{
              flexDirection: 'row',
              gap: '12px',
              paddingVertical: '16px',
              paddingHorizontal: '20px',
              borderBottom: `1px solid ${theme.surface.border}`,
              transition: 'background-color 0.15s ease',
              hover: { backgroundColor: theme.surface.hoverRow },
            }}
          >
            <Image
              styleSheet={{
                width: '40px',
                height: '40px',
                borderRadius: '9999px',
                objectFit: 'cover',
                flexShrink: 0,
              }}
              src={profile.avatarUrl}
              alt={profile.name}
            />

            <Box styleSheet={{ flex: 1, minWidth: 0, gap: '6px' }}>
              <Box
                styleSheet={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: '6px',
                  flexWrap: 'wrap',
                }}
              >
                <Text styleSheet={{ color: theme.surface.textPrimary, fontSize: '15px', fontWeight: '700' }}>
                  {profile.name}
                </Text>
                <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '14px' }}>
                  @{profile.username} · {updatedLabel}
                </Text>
              </Box>

              <Text
                styleSheet={{
                  color: theme.surface.textPrimary,
                  fontSize: '15px',
                  lineHeight: '1.45',
                }}
              >
                {project.description}
              </Text>

              <Box
                styleSheet={{
                  marginTop: '4px',
                  border: `1px solid ${theme.surface.border}`,
                  borderRadius: '16px',
                  paddingVertical: '12px',
                  paddingHorizontal: '14px',
                  backgroundColor: theme.surface.cardMuted,
                  gap: '4px',
                }}
              >
                <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '13px' }}>
                  {displayDomain}
                </Text>
                <Text
                  tag="h3"
                  styleSheet={{
                    color: theme.surface.textPrimary,
                    fontSize: '15px',
                    fontWeight: '700',
                  }}
                >
                  {project.title}
                </Text>
                <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '13px' }}>
                  {project.tags.join(' · ')}
                  {liveRepo && liveRepo.stars > 0 ? ` · ★ ${liveRepo.stars}` : ''}
                </Text>
              </Box>

              <Box
                styleSheet={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: '20px',
                  marginTop: '4px',
                }}
              >
                {project.demoUrl && (
                  <Link
                    href={project.demoUrl}
                    colorVariantEnabled={false}
                    styleSheet={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: '5px',
                      color: theme.surface.accent,
                      fontSize: '13px',
                      fontWeight: '600',
                      hover: { textDecoration: 'underline' },
                    }}
                  >
                    <Icon name="external_link" size="xs" />
                    Abrir demo
                  </Link>
                )}
                <Link
                  href={project.repoUrl}
                  colorVariantEnabled={false}
                  styleSheet={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: '5px',
                    color: theme.surface.textSecondary,
                    fontSize: '13px',
                    hover: { color: theme.surface.accent },
                  }}
                >
                  <Icon name="code" size="xs" />
                  Ver código
                </Link>
              </Box>
            </Box>
          </Box>
          </motion.div>
        );
      })}

      {/* Demais repositórios do GitHub no mesmo estilo de post */}
      {visibleExtraRepos.map((repo) => {
        const langColor = repo.language ? LANGUAGE_COLORS[repo.language] || theme.surface.accent : null;
        const displayDomain = repo.homepage
          ? repo.homepage.replace(/^https?:\/\//, '')
          : `github.com/${profile.username}`;

        return (
          <motion.div key={repo.name} {...scrollRevealProps}>
          <Box
            tag="article"
            styleSheet={{
              flexDirection: 'row',
              gap: '12px',
              paddingVertical: '16px',
              paddingHorizontal: '20px',
              borderBottom: `1px solid ${theme.surface.border}`,
              transition: 'background-color 0.15s ease',
              hover: { backgroundColor: theme.surface.hoverRow },
            }}
          >
            <Image
              styleSheet={{
                width: '40px',
                height: '40px',
                borderRadius: '9999px',
                objectFit: 'cover',
                flexShrink: 0,
              }}
              src={profile.avatarUrl}
              alt={profile.name}
            />

            <Box styleSheet={{ flex: 1, minWidth: 0, gap: '6px' }}>
              <Box
                styleSheet={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: '6px',
                  flexWrap: 'wrap',
                }}
              >
                <Text styleSheet={{ color: theme.surface.textPrimary, fontSize: '15px', fontWeight: '700' }}>
                  {profile.name}
                </Text>
                <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '14px' }}>
                  @{profile.username} · {formatRelativeDate(repo.pushedAt)}
                </Text>
              </Box>

              {repo.description && (
                <Text
                  styleSheet={{
                    color: theme.surface.textPrimary,
                    fontSize: '15px',
                    lineHeight: '1.45',
                  }}
                >
                  {repo.description}
                </Text>
              )}

              <Box
                styleSheet={{
                  marginTop: '4px',
                  border: `1px solid ${theme.surface.border}`,
                  borderRadius: '16px',
                  paddingVertical: '12px',
                  paddingHorizontal: '14px',
                  backgroundColor: theme.surface.cardMuted,
                  gap: '4px',
                }}
              >
                <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '13px' }}>
                  {displayDomain}
                </Text>
                <Text
                  tag="h3"
                  styleSheet={{
                    color: theme.surface.textPrimary,
                    fontSize: '15px',
                    fontWeight: '700',
                  }}
                >
                  {repo.name}
                </Text>
                <Box
                  styleSheet={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: '10px',
                    flexWrap: 'wrap',
                  }}
                >
                  {repo.language && (
                    <Box styleSheet={{ flexDirection: 'row', alignItems: 'center', gap: '5px' }}>
                      <Box
                        tag="span"
                        styleSheet={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '9999px',
                          backgroundColor: langColor,
                        }}
                      />
                      <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '13px' }}>
                        {repo.language}
                      </Text>
                    </Box>
                  )}
                  {repo.stars > 0 && (
                    <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '13px' }}>
                      ★ {repo.stars}
                    </Text>
                  )}
                </Box>
              </Box>

              <Box
                styleSheet={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: '20px',
                  marginTop: '4px',
                }}
              >
                {repo.homepage && (
                  <Link
                    href={repo.homepage}
                    colorVariantEnabled={false}
                    styleSheet={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: '5px',
                      color: theme.surface.accent,
                      fontSize: '13px',
                      fontWeight: '600',
                      hover: { textDecoration: 'underline' },
                    }}
                  >
                    <Icon name="external_link" size="xs" />
                    Abrir demo
                  </Link>
                )}
                <Link
                  href={repo.htmlUrl}
                  colorVariantEnabled={false}
                  styleSheet={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: '5px',
                    color: theme.surface.textSecondary,
                    fontSize: '13px',
                    hover: { color: theme.surface.accent },
                  }}
                >
                  <Icon name="code" size="xs" />
                  Ver código
                </Link>
              </Box>
            </Box>
          </Box>
          </motion.div>
        );
      })}

      {/* Ação de expandir ou ir para o GitHub */}
      <Box
        styleSheet={{
          paddingVertical: '16px',
          paddingHorizontal: '20px',
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '20px',
          borderBottom: `1px solid ${theme.surface.border}`,
        }}
      >
        {extraRepos.length > 3 && !showMoreRepos && (
          <Button.Base
            onClick={() => setShowMoreRepos(true)}
            styleSheet={{
              color: theme.surface.accent,
              fontSize: '14px',
              fontWeight: '600',
              hover: { textDecoration: 'underline' },
            }}
          >
            Mostrar mais repositórios
          </Button.Base>
        )}
        <Link
          href={`${profile.socials.github}?tab=repositories`}
          colorVariantEnabled={false}
          styleSheet={{
            color: theme.surface.textSecondary,
            fontSize: '14px',
            hover: { color: theme.surface.accent, textDecoration: 'underline' },
          }}
        >
          Ver todos no GitHub ↗
        </Link>
      </Box>
    </Box>
  );
};

Feed.CareerTimeline = function FeedCareerTimeline() {
  const theme = useTheme();

  return (
    <Box>
      {profile.timeline.map((item, index) => {
        const isLast = index === profile.timeline.length - 1;

        return (
          <motion.div key={item.id} {...scrollRevealProps}>
          <Box
            tag="article"
            styleSheet={{
              flexDirection: 'row',
              gap: '12px',
              paddingTop: '16px',
              paddingBottom: isLast ? '20px' : '4px',
              paddingHorizontal: '20px',
              borderBottom: isLast ? `1px solid ${theme.surface.border}` : 'none',
              transition: 'background-color 0.15s ease',
              hover: { backgroundColor: theme.surface.hoverRow },
            }}
          >
            {/* Coluna esquerda estilo thread do X (avatar + linha conectora) */}
            <Box
              styleSheet={{
                alignItems: 'center',
                width: '40px',
                flexShrink: 0,
              }}
            >
              <Image
                styleSheet={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '9999px',
                  objectFit: 'cover',
                  flexShrink: 0,
                }}
                src={profile.avatarUrl}
                alt={profile.name}
              />
              {!isLast && (
                <Box
                  styleSheet={{
                    width: '2px',
                    flex: 1,
                    minHeight: '24px',
                    backgroundColor: theme.surface.borderStrong,
                    marginTop: '6px',
                    opacity: '0.55',
                  }}
                />
              )}
            </Box>

            {/* Conteúdo do marco cronológico */}
            <Box
              styleSheet={{
                flex: 1,
                minWidth: 0,
                gap: '6px',
                paddingBottom: isLast ? '0px' : '16px',
              }}
            >
              <Box
                styleSheet={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: '6px',
                  flexWrap: 'wrap',
                }}
              >
                <Text styleSheet={{ color: theme.surface.textPrimary, fontSize: '15px', fontWeight: '700' }}>
                  {profile.name}
                </Text>
                <Text styleSheet={{ color: theme.surface.accent, fontSize: '13px', fontWeight: '700' }}>
                  {item.period}
                </Text>
              </Box>

              <Text
                tag="h3"
                styleSheet={{
                  color: theme.surface.textPrimary,
                  fontSize: '15px',
                  fontWeight: '700',
                  lineHeight: '1.35',
                }}
              >
                {item.title}
              </Text>

              <Text
                styleSheet={{
                  color: theme.surface.textPrimary,
                  fontSize: '15px',
                  lineHeight: '1.45',
                }}
              >
                {item.summary}
              </Text>

              {item.tags && item.tags.length > 0 && (
                <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '13px' }}>
                  {item.tags.join(' · ')}
                </Text>
              )}

              {item.image && (
                <Box
                  styleSheet={{
                    marginTop: '6px',
                    alignSelf: 'flex-start',
                    maxWidth: '100%',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: `1px solid ${theme.surface.border}`,
                    backgroundColor: theme.surface.cardMuted,
                  }}
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    styleSheet={{
                      display: 'block',
                      maxWidth: '100%',
                      maxHeight: '500px',
                      width: 'auto',
                      height: 'auto',
                    }}
                  />
                </Box>
              )}

              {item.url && (
                <Link
                  href={item.url}
                  colorVariantEnabled={false}
                  styleSheet={{
                    color: theme.surface.accent,
                    fontSize: '13px',
                    fontWeight: '600',
                    marginTop: '2px',
                    hover: { textDecoration: 'underline' },
                  }}
                >
                  {item.url.replace(/^https?:\/\//, '')} ↗
                </Link>
              )}
            </Box>
          </Box>
          </motion.div>
        );
      })}
    </Box>
  );
};

Feed.Stack = function FeedStack() {
  const theme = useTheme();

  return (
    <Box>
      {profile.techGroups.map((group) => (
        <Box
          key={group.category}
          styleSheet={{
            paddingVertical: '16px',
            paddingHorizontal: '20px',
            borderBottom: `1px solid ${theme.surface.border}`,
            gap: '4px',
          }}
        >
          <Text
            styleSheet={{
              color: theme.surface.textPrimary,
              fontSize: '15px',
              fontWeight: '700',
            }}
          >
            {group.category}
          </Text>
          <Text
            styleSheet={{
              color: theme.surface.textSecondary,
              fontSize: '14px',
              lineHeight: '1.5',
            }}
          >
            {group.items.join(' · ')}
          </Text>
        </Box>
      ))}
    </Box>
  );
};

Feed.About = function FeedAbout() {
  const theme = useTheme();

  return (
    <Box>
      <Box
        styleSheet={{
          paddingVertical: '18px',
          paddingHorizontal: '20px',
          borderBottom: `1px solid ${theme.surface.border}`,
          gap: '12px',
        }}
      >
        <Text
          tag="h2"
          styleSheet={{
            color: theme.surface.textPrimary,
            fontSize: '16px',
            fontWeight: '700',
          }}
        >
          Sobre mim
        </Text>

        {profile.aboutParagraphs.map((paragraph, index) => (
          <Text
            key={index}
            styleSheet={{
              color: theme.surface.textPrimary,
              fontSize: '15px',
              lineHeight: '1.5',
            }}
          >
            {paragraph}
          </Text>
        ))}
      </Box>

      <Box
        styleSheet={{
          paddingVertical: '18px',
          paddingHorizontal: '20px',
          borderBottom: `1px solid ${theme.surface.border}`,
          gap: '12px',
        }}
      >
        <Text
          tag="h2"
          styleSheet={{
            color: theme.surface.textPrimary,
            fontSize: '16px',
            fontWeight: '700',
          }}
        >
          Formação
        </Text>

        {profile.education.map((edu) => (
          <Box key={edu.institution} styleSheet={{ gap: '2px' }}>
            <Text styleSheet={{ color: theme.surface.textPrimary, fontSize: '15px', fontWeight: '700' }}>
              {edu.institution}
            </Text>
            <Text styleSheet={{ color: theme.surface.textSecondary, fontSize: '14px' }}>
              {edu.course} · {edu.period}
            </Text>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
