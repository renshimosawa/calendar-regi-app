import type { ReactNode } from "react";
import dayjs from "dayjs";
import { useRouter } from "next/router";
import Card from "@mui/material/Card";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SeoHead from "@/components/SeoHead";
import {
  googleCalendarUrl,
  outlookUrl,
  parseShareQuery,
  timetreeUrl,
} from "@/lib/calendar";
import { SITE_TITLE } from "@/lib/site";

const DISPLAY_DATE_FORMAT = "YYYY年M月D日 H時mm分";

const CalendarLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    <Card className="py-2 px-1 flex justify-center items-center gap-x-2 min-w-[300px]">
      {children}
    </Card>
  </a>
);

export default function RenderPage() {
  const router = useRouter();
  // 静的出力にも OGP を載せるため、読み込み中でも出す
  const head = <SeoHead pageTitle={`${SITE_TITLE}※デフォルトブラウザ推奨`} />;

  // 静的出力のため、初回描画では query が空。準備ができるまで待つ
  if (!router.isReady) {
    return (
      <div>
        {head}
        Loading...
      </div>
    );
  }

  const event = parseShareQuery(router.query);

  return (
    <div>
      {head}
      <Header />
      <main className="mt-24 pb-20 m:px-[5%] min-h-[85vh]">
        <div className="text-center">
          <h1 className="text-4xl font-bold m:text-2xl">{SITE_TITLE}</h1>
          <p>デフォルトブラウザ推奨</p>
          <div className="text-left inline-block m-auto">
            <p className="mt-2">タイトル: {event.title}</p>
            <p>開始日時: {dayjs(event.startDate).format(DISPLAY_DATE_FORMAT)}</p>
            <p>終了日時: {dayjs(event.endDate).format(DISPLAY_DATE_FORMAT)}</p>
            <p>場所: {event.location}</p>
          </div>
        </div>
        <div className="mt-10 max-w-[700px] m-auto flex flex-col gap-y-4 justify-center items-center">
          <CalendarLink href={googleCalendarUrl(event)}>
            <img src="/google-calender.svg" alt="" width={32} height={32} />
            Googleカレンダーで登録
          </CalendarLink>
          <div>
            <CalendarLink href={timetreeUrl(event)}>
              <img
                src="/TimeTree_Green_Rectangle.svg"
                alt="TimeTree"
                width={120}
                height={32}
              />
              で登録
            </CalendarLink>
            <p className="text-base text-slate-600 mt-1">
              ※ Time treeの時間/場所指定は手動でお願いします。
            </p>
          </div>
          <CalendarLink href={outlookUrl(event)}>
            <img src="/outlook-calender.svg" alt="" width={32} height={32} />
            Outlookカレンダーで登録
          </CalendarLink>
        </div>
      </main>
      <Footer />
    </div>
  );
}
