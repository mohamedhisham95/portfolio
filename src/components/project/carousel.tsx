import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';

// Icons
import { Image } from 'lucide-react';

// Shadcn
import { Card, CardContent } from '@/components/ui/card';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

export function Carousel({ screenshots }: { screenshots: string[] }) {
  return (
    <>
      {screenshots?.length === 0 ? (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Image />
            </EmptyMedia>
            <EmptyTitle>No Images</EmptyTitle>
            <EmptyDescription>No images found</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : (
        <Swiper
          modules={[Navigation, Pagination, Scrollbar, A11y]}
          spaceBetween={50}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          scrollbar={{ hide: true }}
          className="drop-shadow-md dark:drop-shadow-2xl shadow-md dark:shadow-2xl"
        >
          {screenshots.map((item: string, index: number) => (
            <SwiperSlide key={index}>
              <div className="p-0">
                <Card className="rounded-md">
                  <CardContent className="p-0 rounded-md w-full">
                    <img
                      src={item}
                      alt={`Screenshot - ${index + 1}`}
                      className="w-full h-80 rounded-md"
                    />
                  </CardContent>
                </Card>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </>
  );
}
