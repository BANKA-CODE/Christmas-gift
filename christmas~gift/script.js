const giftbox = document.getElementById('giftbox');
const secretMessage = document.getElementById('secretMessage');
const hint = document.getElementById('hint');

giftbox.addEventListener('click',()=> {

    giftbox.classList.add('opened');
    secretMessage.classList.add('show');
    hint.textContent = '⭐Merry Christmas⭐';

    burstConfetti();

});

//confetti



//create falling snowflakes 

function createSnowflake(){
    const snowflake = document.createElement('div');
    snowflake.textContent='❄️';


    snowflake.style.position='fixed';
    snowflake.style.top='-20px';
    snowflake.style.left = Math.random() * 100 +'vw';
    snowflake.style.fontSize=(Math.random()*15+10)+'px';
    snowflake.style.opacity = Math.random();
    snowflake.style.pointerEvents = 'none';
    snowflake.style.transition='transform 5s linear';

    document.body.appendChild(snowflake);

    setTimeout(()=> {
        snowflake.style.transform = 'translateY(110vh)';
    }, 50 );

     setTimeout(()=> {
        snowflake.remove();
    }, 5000);

    

}
setInterval(createSnowflake,250);

function burstConfetti(){
   const emojis = ['🎄','⭐','🎁','🥂'];

   for(let i = 0; i < 25; i++){

         const spark = document.createElement('div');
         spark.textContent = emojis[Math.floor(Math.random()*emojis.length)];

         spark.style.position = 'fixed';
         spark.style.left='50%';
         spark.style.top='45%';
         spark.style.fontSize='24px';
         spark.style.pointerEvents='none';
         spark.style.transition='all 1s ease-out';
         document.body.appendChild(spark);

         const angle = Math.random()*Math.PI*2;
         const distance = Math.random()*180+60;
         const x = Math.cos(angle)*distance;
         const y = Math.sin(angle)*distance;

         setTimeout(()=> {
            spark.style.transform = `translate(${x}px, ${y}px) scale(0.5)`;
         spark.style.opacity = '0';
      
        }, 20); 

        setTimeout(() => {
            spark.remove();
            
        }, 1000);
   }
}