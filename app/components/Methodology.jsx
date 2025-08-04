import React, { useRef } from 'react';
import { gsap } from 'gsap';

const Card = ({ title, content }) => {
  const h2Ref = useRef(null);

  const getRandomValue = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const handleMouseEnter = () => {
    const x = getRandomValue(-20, 20);
    const y = getRandomValue(-20, 20);
    const z = getRandomValue(0, 100);
    gsap.to(h2Ref.current, {
      x,
      y,
      z,
      duration: 0.3,
      delay: 0.15,
      ease: 'power2.inOut',
    });
  };

  const handleMouseLeave = () => {
    gsap.to(h2Ref.current, {
      x: 0,
      y: 0,
      z: 0,
      duration: 0.3,
      delay: 0.15,
      ease: 'power2.inOut',
    });
  };

  return (
    <div>
      <h2
        ref={h2Ref}
        className="text-2xl transform transform-initial"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {title}
      </h2>
      <p>{content}</p>
    </div>
  );
};

const Methodology = () => {
  const cards = [
    {
      title: '1. Beatae Vitae',
      content:
        'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur vel eum iure.',
    },
    {
      title: '2. Tdicta Sunt Sxplicabo',
      content:
        "quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
    },
    {
      title: '3. Consequuntur Magni',
      content:
        'Quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur vel eum iure',
    },
    {
      title: '4. Doloremque',
      content:
        'Nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in.',
    },
    {
      title: '5. Aliquam & Quaerat',
      content:
        'Sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur.',
    },
    {
      title: '6. Adipisci Velit',
      content:
        'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur',
    },
    {
      title: '7. Nemo Enim',
      content:
        'Consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amets.',
    },
    {
      title: '8. Inventore Veritatis',
      content:
        'Sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est.',
    },
    {
      title: '9. Architecto Veritatis',
      content:
        'Magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amets.',
    },
    {
      title: '10. Quaerat',
      content:
        'Quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est',
    },
    {
      title: '11. Minima Veniam',
      content:
        'Tvel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequature.',
    },
    {
      title: '12. Dolorem Ipsum',
      content:
        'Wvel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae.',
    },
  ];

  return (
    <div className="w-full px-[12%] py-[7rem] scroll-mt-20">
      <style>
        {`
          .transform-initial {
            transform: translate3d(0px, 0px, 0px);
            rotate: none;
            scale: none;
          }
        `}
      </style>
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 mt-16 sm:mt-20 lg:mt-28">
        {cards.map((card, index) => (
          <Card key={index} title={card.title} content={card.content} />
        ))}
      </div>
    </div>
  );
};

export default Methodology;