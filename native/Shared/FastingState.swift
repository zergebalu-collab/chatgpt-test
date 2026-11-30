import Foundation

struct FastingState: Codable, Equatable {
    var eatingStartMinutes: Int = 12 * 60
    var eatingDurationMinutes: Int = 8 * 60
    var startOfEatingWindow: Date { nextEatingStart(from: Date()) }
    var phase: Phase { phase(at: Date()) }
    enum Phase: String, Codable { case fasting = "BÖJTÖLSZ", eating = "EHETSZ" }
    func phase(at date: Date) -> Phase { let start = nextEatingStart(from: date); let end = Calendar.current.date(byAdding: .minute, value: eatingDurationMinutes, to: start)!; return date >= start && date < end ? .eating : .fasting }
    func nextTransition(from date: Date) -> Date { let start = nextEatingStart(from: date); let end = Calendar.current.date(byAdding: .minute, value: eatingDurationMinutes, to: start)!; if date >= start && date < end { return end }; return start }
    func nextEatingStart(from date: Date) -> Date { let cal=Calendar.current; let today=cal.startOfDay(for: date); let candidate=cal.date(byAdding: .minute, value: eatingStartMinutes, to: today)!; if candidate > date { return candidate }; let tomorrow=cal.date(byAdding: .day, value: 1, to: today)!; return cal.date(byAdding: .minute, value: eatingStartMinutes, to: tomorrow)! }
    func countdown(to target: Date, now: Date = Date()) -> String { let s=max(0,Int(target.timeIntervalSince(now))); return String(format: "%02d:%02d:%02d",s/3600,(s%3600)/60,s%60) }
}
