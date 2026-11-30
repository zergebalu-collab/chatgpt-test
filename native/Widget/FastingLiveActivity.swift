import ActivityKit
import WidgetKit
import SwiftUI

struct FastingActivityAttributes: ActivityAttributes {
    struct ContentState: Codable, Hashable { var phase:String; var transition:Date }
    var eatingStartMinutes:Int
}
struct FastingLiveActivity: Widget {
    var body: some WidgetConfiguration { ActivityConfiguration(for:FastingActivityAttributes.self){context in VStack(alignment:.leading){Text(context.state.phase).font(.headline);Text(context.state.transition,style:.timer).font(.title.monospacedDigit());Text("Következő váltás").font(.caption)}.padding().activityBackgroundTint(Color.black).activitySystemActionForegroundColor(.green) } dynamicIsland:{context in DynamicIsland { DynamicIslandExpandedRegion(.leading){Text(context.state.phase)}; DynamicIslandExpandedRegion(.trailing){Text(context.state.transition,style:.timer).monospacedDigit()}; DynamicIslandExpandedRegion(.bottom){Text("Következő váltás")} } compactLeading:{Text(context.state.phase == "BÖJTÖLSZ" ? "16" : "8")} compactTrailing:{Text(context.state.transition,style:.timer).monospacedDigit()} minimal:{Text("⏱")} } }
}
