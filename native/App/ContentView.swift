import SwiftUI
import ActivityKit

struct ContentView: View {
    @AppStorage("eatingStartMinutes") private var eatingStartMinutes = 12 * 60
    @State private var now = Date()
    private var state: FastingState { FastingState(eatingStartMinutes: eatingStartMinutes) }
    private var transition: Date { state.nextTransition(from: now) }
    private var phase: FastingState.Phase { state.phase(at: now) }
    var body: some View {
        ZStack { LinearGradient(colors:[Color(red:0.05,green:0.08,blue:0.14),Color(red:0.12,green:0.22,blue:0.34)],startPoint:.top,endPoint:.bottom).ignoresSafeArea(); VStack(spacing:24) {
            Text("⏱ 16:8 BÖJTKÖVETŐ").font(.headline).padding(.top,20)
            Text(phase.rawValue).font(.title2.bold()).foregroundStyle(phase == .fasting ? .green : .yellow)
            ZStack { Circle().stroke(.white.opacity(0.12),lineWidth:14); Circle().trim(from:0,to:progress).stroke(phase == .fasting ? .green : .yellow,style:StrokeStyle(lineWidth:14,lineCap:.round)).rotationEffect(.degrees(-90)); VStack(spacing:6){Text(state.countdown(to:transition,now:now)).font(.system(size:42,weight:.bold,design:.rounded)).monospacedDigit();Text("a következő váltásig").foregroundStyle(.secondary)} }.frame(width:280,height:280)
            Text("Következő váltás: \(transition.formatted(date:.omitted,time:.shortened))").foregroundStyle(.secondary)
            VStack(alignment:.leading,spacing:12){Text("Étkezési ablak kezdete").font(.headline); DatePicker("",selection:Binding(get:{Calendar.current.date(byAdding:.minute,value:eatingStartMinutes,to:Calendar.current.startOfDay(for:Date())) ?? Date()},set:{eatingStartMinutes=Calendar.current.component(.hour,from:$0)*60+Calendar.current.component(.minute,from:$0)}),displayedComponents:.hourAndMinute).labelsHidden().datePickerStyle(.wheel).frame(maxWidth:.infinity);Button("Live Activity indítása") { startActivity() }.buttonStyle(.borderedProminent).tint(.green);Button("Live Activity leállítása",role:.destructive){endActivities()}.buttonStyle(.bordered) }.padding().background(.white.opacity(0.07),in:RoundedRectangle(cornerRadius:20))
            Spacer(minLength:0)
        }.padding(.horizontal,20).foregroundStyle(.white) }.onAppear{Timer.scheduledTimer(withTimeInterval:1,repeats:true){_ in now=Date()}}
    }
    private var progress: CGFloat { let duration=phase == .fasting ? 16*3600 : 8*3600; let remaining=transition.timeIntervalSince(now); return CGFloat(max(0,min(1,1-remaining/duration))) }
    private func startActivity(){ guard ActivityAuthorizationInfo().areActivitiesEnabled else{return}; let attrs=FastingActivityAttributes(eatingStartMinutes:eatingStartMinutes); let content=FastingActivityAttributes.ContentState(phase:phase.rawValue,transition:transition); do { _ = try Activity.request(attributes:attrs,content:ActivityContent(state:content,staleDate:transition),pushType:nil) } catch { print(error) } }
    private func endActivities(){Task{for activity in Activity<FastingActivityAttributes>.activities { await activity.end(nil,dismissalPolicy:.immediate) }}}
}
