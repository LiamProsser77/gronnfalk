<a href="https://liamprosser77.github.io/gronnfalk/">
  <img
    src="https://github.com/user-attachments/assets/cff7ab19-66cf-4a35-a67c-2268849c6e1b"
    alt="GronnFalk"
    width="512"
  >
</a>

![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)
![Privacy-first: yes](https://img.shields.io/badge/Privacy--first-yes-brightgreen.svg)
![Last commit](https://img.shields.io/github/last-commit/LiamProsser77/gronnfalk)
![GitHub stars](https://img.shields.io/github/stars/LiamProsser77/gronnfalk)

<p align="center">
  <strong>"The simple soap search"</strong><br/>
</p>

GronnFalk is an open-source, privacy-focused metasearch engine built for a simple and independent search experience.

<details>
  <summary><strong>Search Engines crawled by GronnFalk</strong></summary>
 
[SearXNG](https://searx-ie07.onrender.com/)
  
[4get](https://search.yonderly.org)
  
[DuckDuckGo](https://duckduckgo.com/)
  
[Brave](https://search.brave.com/)
  
[Google](https://google.com)
  
[Degoog](https://degoog.org/)
  
[Mwmbl](https://mwmbl.org/)
  
  </details>

## Instances
Make your own GronnFalk Instance at: [Gronnfalk Instances](https://github.com/LiamProsser77/gronnfalk-instances)

## Install
<details>
  <summary><strong>Installation Guide</strong></summary>

### Run GronnFalk with Docker

[![Docker Supported](https://img.shields.io/badge/Docker-Supported-2496ED?logo=docker&logoColor=white)](https://hub.docker.com/repository/docker/liamprosser77/gronnfalk/general)

Run your own GronnFalk instance using Docker.

#### Requirements

- Docker
- Docker Compose
- The GronnFalk repository

#### Installation

Clone the GronnFalk repository:

```
git clone https://github.com/LiamProsser77/gronnfalk.git
cd gronnfalk
```

Build and start GronnFalk:

```
docker compose up -d --build
```

Once Docker finishes, open:

```
http://localhost:8080
```

Your own GronnFalk instance should now be running.

#### Stop GronnFalk

```
docker compose down
```

#### Update GronnFalk

```
git pull
docker compose up -d --build
```

#### Docker Files

- `Dockerfile` — Builds the GronnFalk Docker image.
- `docker-compose.yml` — Runs the GronnFalk container.
- `.dockerignore` — Excludes unnecessary files from the image.

</details>

<details>
  <summary><strong>Local Developer Instance</strong></summary>
  
- Run `npm install` to install dependencies
- Run `npm start` to run the API
- Run the front-end with any of the following static hosting options:
  - `node render-server.js`
  - `npx serve .`
  - `python3 -m http.server 8080`
- Browse to `localhost:8080`

</details>


## Deploy

<details>
  <summary><strong>Deploy Guide</strong></summary>

### Deploy with Railway

[![Railway Supported](https://img.shields.io/badge/Railway-Supported-8B5CF6?logo=railway&logoColor=white)](https://railway.com/)

Deploy your own GronnFalk instance with Railway.

1. Open Railway.
2. Select **Deploy from GitHub repo**.
3. Choose **GronnFalk**.
4. Click **Deploy**.

Railway will automatically use the included `Dockerfile`.

### Deploy with Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/LiamProsser77/gronnfalk)

Deploy your own GronnFalk instance to Render directly from GitHub.

#### Requirements

- A GitHub account
- A Render account

#### Installation

1. Click the **Deploy to Render** button above.
2. Sign in to Render with your GitHub account.
3. Review the GronnFalk deployment settings.
4. Click **Apply** or **Deploy**.
5. Wait for Render to build and start your GronnFalk instance.

Once deployment is complete, Render will provide you with a URL for your own GronnFalk instance.

#### Render Files

- `render.yaml` — Configures the GronnFalk Render deployment.

</details>

## About GronnFalk

GronnFalk was founded on **August 14, 2026**, from an unexpected source of inspiration: a bar of soap.

A unique texture inside the soap closely resembled the shape of what would eventually become the GronnFalk logo. That small coincidence sparked the idea behind the project and marked the beginning of GronnFalk.

Since then, GronnFalk has grown into a privacy-focused search engine built around **simplicity, privacy, and open development**.

The project is developed publicly on GitHub, where the community can explore the code, report issues, suggest ideas, and contribute.

**A search engine born from an unlikely inspiration.**

## Community

Need help or want to connect? Join the GronnFalk community:

<table align="center"><tr><td><a href="https://app.element.io/#/room/#gronnfalk:matrix.org"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Element_(software)_logo_(2024).svg" width="48" height="48" alt="Element"></a></td><td align="center">&nbsp;&nbsp;&nbsp;&nbsp;<strong>Matrix</strong>&nbsp;&nbsp;&nbsp;&nbsp;</td></tr></table>

## What GronnFalk is not

- GronnFalk is not a fork of SearXNG
- GronnFalk does not track its users
- GronnFalk does not have its own index, GronnFalk is a metasearch engine


## Pronunciation

### GronnFalk

**English:** `/ˈɡrɒn.fɔːlk/` — **GRON-fawk**  
**Norwegian:** `/ˈɡrʊn.fɑlk/` — **GROON-falk**

**Simple pronunciation:** **GRON-falk**

The name **GronnFalk** was inspired by Norwegian-style naming, giving the project its distinctive sound and character. In English it means **Green Falcon**.

<details>
  <summary><strong>Screenshots</strong></summary>

<img width="562" height="230" alt="gronnfalk3.png" src="https://github.com/user-attachments/assets/dd60ac41-34be-4d0e-88f4-cb054e533c82" /> <img width="562" height="230" alt="Screenshot2" src="https://github.com/user-attachments/assets/3de3928c-f487-4bd3-b315-a35b554007e8" /> <img width="562" height="230" alt="Screenshot1" src="https://github.com/user-attachments/assets/4f111c05-c901-4a4e-8210-7b7d80623dd1" /> <img width="562" height="300" alt="gronnfalk-screenshot" src="https://github.com/user-attachments/assets/449b0457-6c19-4424-b2e9-b052ecc2daaf"/>
</details>

### But what about:
[SearXNG](https://searx-ie07.onrender.com/)
<br>
[Whoogle](https://search.sethforprivacy.com/)
<br>
[4get](https://4get.ca/)

**All these are great but, GronnFalk is easy to host and is free to have your own instance online.**


### JSON
To see JSON and crawl GronnFalk go to this page:
[JSON API](https://gronnfalk-api-aijg.onrender.com/)

### Contributors

<a href="https://github.com/LiamProsser77/gronnfalk/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=LiamProsser77/gronnfalk" />
</a>

## Built-In Browser Support

GronnFalk is included as an optional built-in search engine preset in **[Nordstjernen Sol](https://github.com/nordstjernen-web/nordstjernen-sol-browser)** (v1.0.56+), an open-source, zero-telemetry desktop browser with a custom rendering engine built by [@andreasrosdal](https://github.com/andreasrosdal).

### How to Enable GronnFalk in Nordstjernen Sol
1. Open **Settings**
2. Under **Search engine**, open the dropdown menu and select **GronnFalk**.

### Using GronnFalk in Other Browsers
You can also add GronnFalk as a custom search engine in **Firefox, Brave, Vivaldi, LibreWolf, or Chromium** using this query URL:
```text
https://liamprosser77.github.io/gronnfalk/results.html?q=%s
```


### License 
<a href="https://www.apache.org/licenses/LICENSE-2.0.html">
  <img src="1.png" alt="GronnFalk" width="200">
</a>

GronnFalk is licensed under the Apache License 2.0,
<a href="https://github.com/LiamProsser77/gronnfalk/blob/main/LICENSE">For more see here.</a>

<br> 

The GronnFalk logo was fully hand drawn by Liam Prosser







    
