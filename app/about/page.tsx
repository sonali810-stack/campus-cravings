import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const team = [
  { name: 'Arjun Sharma', role: 'Founder & CEO', emoji: '👨‍💼' },
  { name: 'Priya Singh', role: 'Head of Operations', emoji: '👩‍💼' },
  { name: 'Rohan Gupta', role: 'Tech Lead', emoji: '👨‍💻' },
  { name: 'Anjali Mehta', role: 'Marketing', emoji: '👩‍🎨' },
];

const values = [
  { emoji: '🌿', title: 'Fresh Ingredients', desc: 'Every dish is prepared with the freshest ingredients sourced daily.' },
  { emoji: '⚡', title: 'Fast Service', desc: 'We know your time is precious. Get your food hot and on time.' },
  { emoji: '❤️', title: 'Made with Love', desc: 'Our outlets pour passion into every meal they prepare.' },
  { emoji: '🌍', title: 'Sustainable', desc: 'We care about eco-friendly practices and reducing food waste.' },
];

export default function AboutPage() {
  return (
    <div className="page-bg">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/8 rounded-full blur-3xl" />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 glass-orange rounded-full px-4 py-2 mb-6 text-sm text-orange-300">
            🍽️ Our Story
          </div>
          <h1 className="text-5xl sm:text-6xl font-black font-['Sora'] text-white mb-6">
            About <span className="gradient-text">Campus Cravings</span>
          </h1>
          <p className="text-gray-400 text-xl leading-relaxed">
            Born on the campus of Bennett University, Campus Cravings was created to make ordering food simpler, faster, and more enjoyable for every student.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="glass rounded-3xl p-8 border border-white/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent" />
              <div className="relative text-center py-8">
                <div className="text-8xl mb-4">🏫</div>
                <div className="text-3xl font-bold gradient-text">Bennett University</div>
                <div className="text-gray-400 mt-2">Greater Noida, India</div>
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="glass rounded-2xl p-4">
                    <div className="text-2xl font-bold text-orange-400">4</div>
                    <div className="text-sm text-gray-400">Outlets</div>
                  </div>
                  <div className="glass rounded-2xl p-4">
                    <div className="text-2xl font-bold text-orange-400">50+</div>
                    <div className="text-sm text-gray-400">Menu Items</div>
                  </div>
                  <div className="glass rounded-2xl p-4">
                    <div className="text-2xl font-bold text-orange-400">2K+</div>
                    <div className="text-sm text-gray-400">Students</div>
                  </div>
                  <div className="glass rounded-2xl p-4">
                    <div className="text-2xl font-bold text-orange-400">4.8★</div>
                    <div className="text-sm text-gray-400">Avg Rating</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Why We Built This</h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Campus life can be hectic — labs, assignments, group projects, and exams leave little time for students to think about food. Campus Cravings was born from the simple idea that great food should always be accessible.
                </p>
                <p>
                  We partnered with all the beloved outlets on Bennett University campus to bring their delicious menus to your fingertips. Whether you want a spicy Kathi Roll between classes or a comforting bowl of Maggi after a long night of coding — we&apos;ve got you covered.
                </p>
                <p>
                  Our mission: <span className="text-orange-400 font-semibold">no student should ever skip a meal</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Our <span className="gradient-text">Values</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val) => (
              <div key={val.title} className="glass rounded-3xl p-6 border border-white/10 text-center card-hover">
                <div className="text-4xl mb-4">{val.emoji}</div>
                <h3 className="text-white font-bold mb-2">{val.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Meet the <span className="gradient-text">Team</span></h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="glass rounded-3xl p-6 border border-white/10 text-center card-hover">
                <div className="w-16 h-16 glass-orange rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">
                  {member.emoji}
                </div>
                <h3 className="text-white font-bold text-sm">{member.name}</h3>
                <p className="text-orange-400 text-xs mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
