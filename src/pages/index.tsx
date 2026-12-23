import { useState } from "react";
import { Inter } from "next/font/google";
import Link from "next/link";
import type { Dayjs } from "dayjs";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import LaunchIcon from "@mui/icons-material/Launch";
import { DateTimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SeoHead from "@/components/SeoHead";
import { buildShareUrl } from "@/lib/calendar";
import { SITE_TITLE } from "@/lib/site";

const inter = Inter({ subsets: ["latin"] });

const SUPPORTED_CALENDARS = [
  { src: "/google-calender.svg", alt: "Google カレンダー" },
  { src: "/outlook-calender.svg", alt: "Outlookカレンダー" },
  { src: "/timetree-calender.svg", alt: "Time tree" },
];

type CopyStatus = "idle" | "copied" | "failed";

export default function Home() {
  const [title, setTitle] = useState("");
  const [startDate, setStartDate] = useState<Dayjs | null>(null);
  const [endDate, setEndDate] = useState<Dayjs | null>(null);
  const [location, setLocation] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");

  const validate = () => {
    if (!title) return "タイトルを入力してください";
    if (!startDate) return "開始日時を入力してください";
    if (!endDate) return "終了日時を入力してください";
    return "";
  };

  const handleSubmit = () => {
    const error = validate();
    setAlertMessage(error);
    if (error || !startDate || !endDate) return;

    setCopyStatus("idle");
    setShareUrl(
      buildShareUrl({ title, start: startDate, end: endDate, location })
    );
  };

  const copyToClipboard = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopyStatus("copied");
    } catch (err) {
      console.error("コピーに失敗しました: ", err);
      setCopyStatus("failed");
    }
  };

  return (
    <div>
      <SeoHead />
      <Header />
      <main className={`mt-24 pb-20 m:px-[5%] min-h-[87vh] ${inter.className}`}>
        <div className="text-center">
          <h1 className="text-3xl font-bold m:text-2xl">{SITE_TITLE}</h1>
          <p className="text-xl mt-5">
            <span className="font-bold text-orange-800">
              「この予定カレンダー入れといて！」
            </span>
            <br />
            このサイトを共有すれば、友達は自分のカレンダーに合わせて、予定をすぐに登録できます。
          </p>

          <ul className="mt-3 text-base text-slate-600">
            <li>
              ※
              URLを生成する性質上、ブラウザ版を提供しているカレンダーにしか対応していません。
            </li>
            <li>
              ※
              ユーザー登録を実装するのは色々面倒なので、URLパラメーターを読み取って復元します。
            </li>
            <li>
              ※ カレンダー提供元の仕様が変わったらどうしようもありません。
            </li>
            <li>※ 以下のカレンダーにしか対応してません、ごめん。</li>
          </ul>
          <div className="flex justify-center items-center gap-x-3">
            {SUPPORTED_CALENDARS.map(({ src, alt }) => (
              <img key={src} src={src} alt={alt} width={32} height={32} />
            ))}
          </div>

          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <div className="mt-10 max-w-[700px] m-auto flex flex-col gap-y-4 justify-center items-center">
              <TextField
                className="w-full"
                required
                id="event_title"
                label="STEP 1: タイトル/Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <DateTimePicker
                ampm={false}
                className="w-full"
                label="STEP 2: 開始日時/Start date *"
                value={startDate}
                onChange={setStartDate}
              />
              <DateTimePicker
                ampm={false}
                className="w-full"
                label="STEP 3: 終了日時/End date *"
                value={endDate}
                onChange={setEndDate}
              />
              <TextField
                className="w-full"
                id="event_location"
                label="STEP4 : 場所/Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <Button
                className="mt-4"
                size="large"
                variant="contained"
                onClick={handleSubmit}
              >
                URLを発行する
              </Button>
              {alertMessage && <Alert severity="error">{alertMessage}</Alert>}
            </div>
          </LocalizationProvider>
          {shareUrl && (
            <div className="mt-8">
              <p className="font-bold text-orange-800">
                このURLを友達に共有してください！
              </p>
              <div className="flex justify-center items-center">
                <Tooltip title="コピーする">
                  <button type="button" onClick={copyToClipboard}>
                    <Card className="max-w-[700px] inline-block p-2">
                      <p className="break-all">{shareUrl}</p>
                    </Card>
                  </button>
                </Tooltip>
                <Tooltip title="新規タブで開く">
                  <Link href={shareUrl} target="_blank" rel="noopener noreferrer">
                    <LaunchIcon />
                  </Link>
                </Tooltip>
              </div>
              <p className="mt-2" role="status">
                {copyStatus === "copied" && "コピーされました！"}
                {copyStatus === "failed" &&
                  "コピーに失敗しました。URLを選択してコピーしてください。"}
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
