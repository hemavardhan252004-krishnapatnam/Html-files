import java.applet.*;
import jawa.awt.*;
/*<applet code=Applet width=400 height=200>
</applet>*/
public class Applet1 extends Applet{
     public void init(){
         setBackground(Color.Black);
         setForeground(Color.White);
        }
     public void paint(Graphics g){
         g.drawString("welcome to applets",120,120);
     }
}