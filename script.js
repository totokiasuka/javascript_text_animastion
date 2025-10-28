//Javascript
console.log('Hello world!');
// フェード
const fade = document.querySelector('.fade');//動きをつけたい対象の定義付け　fadeという定数を箱に収める

const fadeKeyframes = {
  opacity: [0, 1],
}//透明度を変える：opacity

const fadeOptions = {
  duration: 3000,
  easing: 'ease',
  fill: 'forwards',
}//時間に関する設定を書いている（アニメーションの時間設定）
//duration:アニメーションの再生時間。ミリ秒で書く、3000なら3秒
//easing:アニメーションが変化する速度やタイミング。easeは、開始と終了は穏やかに変化する
//fill:アニメーション再生前後の状態。forwardsは、最後の状態を維持する

//direction:アニメーションの実行方向。normal（通常）、alternate（交互）、reverse（逆方向）、alternate-reverse（alternateの逆方向）
//easing:linear（一定速度。初期値）、ease-in（ゆっくり〜速く）、ease-out（速い〜だんだんゆっくり）、ease-in-out（開始と終了は穏やか）
//fill:none（なし。初期値）、backwords（最初のキーフレームを適用）、both（forwardsとbackwardsの両方）
//iterations:繰り返し回数。初期値は１。ループはInfinity　※大文字の「I」

fade.animate(fadeKeyframes, fadeOptions);//動かす要素.animate(内容（キーフレーム）, 再生時間);

// 回転
const spin = document.querySelector('.spin');

const spinKeyframes = {
  rotate: ['x 360deg','x 0deg'],
  opacity: [0, 1],
}

const spinOptions = {
  duration: 2000,
  easing: 'ease',
}

spin.animate(spinKeyframes, spinOptions);

// 色の変更
const color = document.querySelector('.color');

const colorKeyframes = {
  backgroundColor: ['orange ','yellow ','lightgreen','skyblue'],
}

const colorOptions = {
  duration: 5000,
  direction: 'alternate',
  iterations: Infinity,
}

color.animate(colorKeyframes,colorOptions);

// 延びる背景
const line = document.querySelector('.line');

const lineKeyframes = {
  width: ['0','100%'],
  color: ['transparent','#FFF'],
}

const lineOptions = {
  duration: 2000,
  fill: 'forwards',
}

line.animate(lineKeyframes,lineOptions);

// スライドイン
const slide = document.querySelector('.slide-in');

const slideKeyframes = {
  opacity: [0, 1],
  translate: ['0 50px', 0],
};

const slideOptions = {
  duration: 1000,
  fill: 'forwards',
};

slide.animate(slideKeyframes,slideOptions);

