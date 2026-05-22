import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";

interface RadioChannel {
  url: string;
  thumb: string;
  channelName: string;
  slogan: string;
  frequency: string;
}

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.css"],
})
export class AppComponent implements OnInit, OnDestroy {
  playList: RadioChannel[] = [
    {
      url: "http://stream.zeno.fm/8wv4d8g4344tv",
      thumb: "/assets/radio-today.webp",
      channelName: "Radio Today",
      slogan: "The 1st & #1 Private Radio Station",
      frequency: "89.6",
    },
    // {
    //   url: "http://stream.zeno.fm/8wv4d8g4344tv",
    //   thumb: "/assets/abc-radio.webp",
    //   channelName: "ABC Radio",
    //   slogan: "FRV BLV (nobodycars remux)",
    //   frequency: "89.6",
    // },
    {
      url: "https://stream.zenolive.com/umq9q5uuva5tv",
      thumb: "/assets/radio-shadhin.jpg",
      channelName: "Radio Shadhin",
      slogan: "Relax Company and Cocock",
      frequency: "92.4",
    },
    // {
    //   url: "https://vega.streamerr.co:8280/stream",
    //   thumb: "http://ekattor.fm/assets/images/play480.png",
    //   channelName: "Radio 71",
    //   slogan: "Williamina Black",
    //   frequency: "98.4",
    // },
    {
      url: "https://stream-28.zeno.fm/ybf1umk1k18uv?zs=7096ADwvQBSF6jP1CKhueQ",
      thumb: "/assets/radio-bhumi.png",
      channelName: "Radio Bhumi",
      slogan: "",
      frequency: "92.8",
    },
    {
      url: "https://play.dhakafm904.com/",
      thumb: "/assets/dhaka-fm.png",
      channelName: "Dhaka FM",
      slogan: "",
      frequency: "90.4",
    },
    // {
    //   url: "http://103.23.42.189:6020/;stream",
    //   thumb: "http://banglaradio.fm/asset/frontend/images/liveradio/logo.png",
    //   channelName: "Bangla Radio",
    //   slogan: "Wall of Fame",
    //   frequency: "95.2",
    // },
    // {
    //   url: "http://s3.myradiostream.com:14498/;stream",
    //   thumb:
    //     "http://peoplesradio.fm/wp-content/uploads/2019/12/1464080415_pr_logo.png",
    //   channelName: "Peoples Radio",
    //   slogan: "Wall of Fame",
    //   frequency: "91.6",
    // },
    // {
    //   url: "http://182.160.110.180:1020/;stream",
    //   thumb:
    //     "http://radiodhoni.fm/wp-content/uploads/2017/04/Radio-Dhoni-Logo-100-100.png",
    //   channelName: "Radio Aamar",
    //   slogan: "Wall of Fame",
    //   frequency: "91.2",
    // },
    // {
    //   url: "http://str.radiocapital.fm:8000/stream",
    //   thumb:
    //     "http://www.radiocapital.fm/wp-content/uploads/2017/02/capital-FM-Logo-png-1.png",
    //   channelName: "Radio Capital",
    //   slogan: "Wall of Fame",
    //   frequency: "94.8",
    // },
    {
      url: "blob:https://spicefmbd.com/e81099e1-5430-4c22-86e3-078cc88f8b2f",
      thumb: "/assets/spice-fm.png",
      channelName: "Spice FM BD",
      slogan: "",
      frequency: "96.4",
    },
    // {
    //   url: "http://128.199.184.111:11331/stream",
    //   thumb: "http://radiodhol.fm/img/Radio-Dhol-Logo.png",
    //   channelName: "Radio Dhol",
    //   slogan: "Wall of Fame",
    //   frequency: "94.0",
    // },
    // {
    //   url: "http://45.64.135.88:8000/stream1",
    //   thumb: "http://colours.fm/assets/images/beep.png",
    //   channelName: "Colours FM",
    //   slogan: "Wall of Fame",
    //   frequency: "101.6",
    // },
    {
      url: "https://play.radioamber.com/;mp3",
      thumb: "/assets/radio-amber.png",
      channelName: "Radio Amber",
      slogan: "",
      frequency: "102.4",
    },
    // {
    //   url: "http://103.118.79.134:8000/",
    //   thumb:
    //     "http://radiodinraat.fm/wp-content/uploads/2018/03/Untitled-Up2.gif",
    //   channelName: "Radio Din Raat",
    //   slogan: "Wall of Fame",
    //   frequency: "93.6",
    // },
    // {
    //   url: "http://23.227.169.206:9300/;stream",
    //   thumb: "http://cityfm96bd.com/assets/images/logo.png",
    //   channelName: "City FM",
    //   slogan: "Wall of Fame",
    //   frequency: "96.0",
    // },
  ];

  selectedIndex = Math.floor(Math.random() * this.playList.length);
  isPlaying = false;
  audioPlayer = new Audio();

  ngOnInit(): void {
    this.setChannel(this.selectedIndex);
  }

  ngOnDestroy(): void {
    this.audioPlayer.pause();
  }

  get currentChannel(): RadioChannel {
    return this.playList[this.selectedIndex];
  }

  togglePlayPause(): void {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  previous(): void {
    this.selectedIndex =
      this.selectedIndex > 0
        ? this.selectedIndex - 1
        : this.playList.length - 1;
    this.playSelected(this.selectedIndex);
  }

  next(): void {
    this.selectedIndex =
      this.selectedIndex < this.playList.length - 1
        ? this.selectedIndex + 1
        : 0;
    this.playSelected(this.selectedIndex);
  }

  playSelected(index: number): void {
    this.selectedIndex = index;
    this.setChannel(this.selectedIndex);
    this.play();
  }

  private setChannel(index: number): void {
    this.audioPlayer.pause();
    this.audioPlayer.src = this.playList[index].url;
    this.audioPlayer.load();
    this.isPlaying = false;
  }

  private play(): void {
    this.audioPlayer
      .play()
      .then(() => {
        this.isPlaying = true;
      })
      .catch(() => {
        this.isPlaying = false;
      });
  }

  private pause(): void {
    this.audioPlayer.pause();
    this.isPlaying = false;
  }
}
