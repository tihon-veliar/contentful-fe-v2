import { Box, Heading, Center, Text } from '@chakra-ui/react';
import { useLoaderData, Link } from 'react-router-dom';

import RichText from '@/components/RichText';
import Banner from '@/components/Banner';
import type { PageItem } from '@/api/services/contentful/contentPageService';

const HomePage = () => {
  const { title, intro, headerImage } = useLoaderData<PageItem>();
  return (
    <Box
      p={{
        base: 0,
        md: 8,
      }}
    >
      <Banner image={headerImage} />
      <Heading as="h1" size="xl" mb={4} textAlign={'center'}>
        {title}
      </Heading>
      <Box
        mb={4}
        css={{
          '& p': {
            textAlign: 'center',
          },
        }}
      >
        <RichText content={intro?.json} />
      </Box>

      <Center mt={8}>
        <Link to="/bestiary">
          <Text
            fontSize={{
              base: 20,
              md: 30,
            }}
          >
            Research
          </Text>
        </Link>
      </Center>
    </Box>
  );
};

export default HomePage;
