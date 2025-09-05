--[=[
 d888b  db    db d888888b      .d888b.      db      db    db  .d8b.  
88' Y8b 88    88   `88'        VP  `8D      88      88    88 d8' `8b 
88      88    88    88            odD'      88      88    88 88ooo88 
88  ooo 88    88    88          .88'        88      88    88 88~~~88 
88. ~8~ 88b  d88   .88.        j88.         88booo. 88b  d88 88   88    @uniquadev
 Y888P  ~Y8888P' Y888888P      888888D      Y88888P ~Y8888P' YP   YP  CONVERTER 

designed using localmaze gui creator
]=]

-- Services
local Players = game:GetService("Players")
local CoreGui = game:GetService("CoreGui")
local CollectionService = game:GetService("CollectionService")
local TweenService = game:GetService("TweenService")
local UserInputService = game:GetService("UserInputService")

local LocalPlayer = Players.LocalPlayer
local G2L = {}

-- ScreenGui (agora no CoreGui para persistir após a morte)
G2L["ScreenGui_1"] = Instance.new("ScreenGui", CoreGui)
G2L["ScreenGui_1"]["ZIndexBehavior"] = Enum.ZIndexBehavior.Sibling
CollectionService:AddTag(G2L["ScreenGui_1"], "main")

-- Main Frame
G2L["main_2"] = Instance.new("Frame", G2L["ScreenGui_1"])
G2L["main_2"]["BorderSizePixel"] = 0
G2L["main_2"]["BackgroundColor3"] = Color3.fromRGB(30, 30, 30)
G2L["main_2"]["BackgroundTransparency"] = 0.7 -- Transparente
G2L["main_2"]["Size"] = UDim2.new(0, 564, 0, 474)
G2L["main_2"]["Position"] = UDim2.new(0.5, -282, 0.5, -237)
G2L["main_2"]["Name"] = "main"

-- Rounded corners
local corner = Instance.new("UICorner", G2L["main_2"])
corner.CornerRadius = UDim.new(0, 8)

-- Neon border
local border = Instance.new("UIStroke", G2L["main_2"])
border.Thickness = 3
border.Color = Color3.fromRGB(0, 200, 255)
local borderGradient = Instance.new("UIGradient", border)
borderGradient.Color = ColorSequence.new{
    ColorSequenceKeypoint.new(0, Color3.fromRGB(0, 200, 255)),
    ColorSequenceKeypoint.new(1, Color3.fromRGB(100, 50, 200))
}

-- Bottom section (SC2)
G2L["SC2_3"] = Instance.new("Frame", G2L["main_2"])
G2L["SC2_3"]["BorderSizePixel"] = 0
G2L["SC2_3"]["BackgroundColor3"] = Color3.fromRGB(40, 40, 40)
G2L["SC2_3"]["BackgroundTransparency"] = 1 -- Transparente
G2L["SC2_3"]["Size"] = UDim2.new(0, 564, 0, 72)
G2L["SC2_3"]["Position"] = UDim2.new(0, 0, 0, 400)
G2L["SC2_3"]["Name"] = "SC2"

local sc2Corner = Instance.new("UICorner", G2L["SC2_3"])
sc2Corner.CornerRadius = UDim.new(0, 8)
local sc2Border = Instance.new("UIStroke", G2L["SC2_3"])
sc2Border.Thickness = 2
sc2Border.Color = Color3.fromRGB(0, 200, 255)
local sc2BorderGradient = Instance.new("UIGradient", sc2Border)
sc2BorderGradient.Color = ColorSequence.new{
    ColorSequenceKeypoint.new(0, Color3.fromRGB(0, 200, 255)),
    ColorSequenceKeypoint.new(1, Color3.fromRGB(100, 50, 200))
}

-- Close button
G2L["CLOSE_4"] = Instance.new("TextButton", G2L["SC2_3"])
G2L["CLOSE_4"]["BorderSizePixel"] = 0
G2L["CLOSE_4"]["BackgroundColor3"] = Color3.fromRGB(200, 0, 0)
G2L["CLOSE_4"]["Size"] = UDim2.new(0, 112, 0, 50)
G2L["CLOSE_4"]["Text"] = "CLOSE"
G2L["CLOSE_4"]["Name"] = "CLOSE"
G2L["CLOSE_4"]["Position"] = UDim2.new(0, 446, 0, 12)
G2L["CLOSE_4"]["Font"] = Enum.Font.SourceSansBold
G2L["CLOSE_4"]["TextSize"] = 16
G2L["CLOSE_4"]["TextColor3"] = Color3.fromRGB(255, 255, 255)
local closeCorner = Instance.new("UICorner", G2L["CLOSE_4"])
closeCorner.CornerRadius = UDim.new(0, 8)
local closeBorder = Instance.new("UIStroke", G2L["CLOSE_4"])
closeBorder.Thickness = 2
closeBorder.Color = Color3.fromRGB(200, 0, 0)

-- AIM Menu title (SC3)
G2L["SC3_5"] = Instance.new("Frame", G2L["main_2"])
G2L["SC3_5"]["BorderSizePixel"] = 0
G2L["SC3_5"]["BackgroundColor3"] = Color3.fromRGB(22, 159, 209)
G2L["SC3_5"]["BackgroundTransparency"] = 1 -- Transparente
G2L["SC3_5"]["Size"] = UDim2.new(0, 562, 0, 34)
G2L["SC3_5"]["Position"] = UDim2.new(0, 2, 0, 70)
G2L["SC3_5"]["Name"] = "SC3"

local sc3Corner = Instance.new("UICorner", G2L["SC3_5"])
sc3Corner.CornerRadius = UDim.new(0, 8)
local sc3Border = Instance.new("UIStroke", G2L["SC3_5"])
sc3Border.Thickness = 2
sc3Border.Color = Color3.fromRGB(0, 200, 255)
local sc3BorderGradient = Instance.new("UIGradient", sc3Border)
sc3BorderGradient.Color = ColorSequence.new{
    ColorSequenceKeypoint.new(0, Color3.fromRGB(0, 200, 255)),
    ColorSequenceKeypoint.new(1, Color3.fromRGB(100, 50, 200))
}

-- AIM Menu text
G2L["txt1_6"] = Instance.new("TextLabel", G2L["SC3_5"])
G2L["txt1_6"]["BorderSizePixel"] = 0
G2L["txt1_6"]["BackgroundColor3"] = Color3.fromRGB(255, 255, 255)
G2L["txt1_6"]["BackgroundTransparency"] = 1
G2L["txt1_6"]["Size"] = UDim2.new(0, 562, 0, 30)
G2L["txt1_6"]["Text"] = "MENU AIM"
G2L["txt1_6"]["Name"] = "txt1"
G2L["txt1_6"]["Position"] = UDim2.new(0, 0, 0, 2)
G2L["txt1_6"]["Font"] = Enum.Font.SourceSansBold
G2L["txt1_6"]["TextSize"] = 18
G2L["txt1_6"]["TextColor3"] = Color3.fromRGB(255, 255, 255)

-- RN TEAM title
G2L["txt3_c"] = Instance.new("TextLabel", G2L["main_2"])
G2L["txt3_c"]["BorderSizePixel"] = 0
G2L["txt3_c"]["TextSize"] = 24
G2L["txt3_c"]["TextYAlignment"] = Enum.TextYAlignment.Center
G2L["txt3_c"]["BackgroundColor3"] = Color3.fromRGB(2, 12, 16)
G2L["txt3_c"]["BackgroundTransparency"] = 1 -- Transparente
G2L["txt3_c"]["Size"] = UDim2.new(0, 562, 0, 66)
G2L["txt3_c"]["Text"] = "RN TEAM"
G2L["txt3_c"]["Name"] = "txt3"
G2L["txt3_c"]["Position"] = UDim2.new(0, 2, 0, 2)
G2L["txt3_c"]["Font"] = Enum.Font.SourceSansBold
G2L["txt3_c"]["TextColor3"] = Color3.fromRGB(255, 255, 255)

-- Scroll frame for buttons
local ScrollFrame = Instance.new("ScrollingFrame", G2L["main_2"])
ScrollFrame.Name = "ScrollFrame"
ScrollFrame.Size = UDim2.new(0, 560, 0, 280)
ScrollFrame.Position = UDim2.new(0, 2, 0, 110)
ScrollFrame.BackgroundTransparency = 1
ScrollFrame.BorderSizePixel = 0
ScrollFrame.ScrollBarThickness = 8
ScrollFrame.ScrollBarImageColor3 = Color3.fromRGB(0, 200, 255)
ScrollFrame.CanvasSize = UDim2.new(0, 0, 0, 0)

local scrollCorner = Instance.new("UICorner", ScrollFrame)
scrollCorner.CornerRadius = UDim.new(0, 8)
local scrollBorder = Instance.new("UIStroke", ScrollFrame)
scrollBorder.Thickness = 2
scrollBorder.Color = Color3.fromRGB(0, 200, 255)
local scrollBorderGradient = Instance.new("UIGradient", scrollBorder)
scrollBorderGradient.Color = ColorSequence.new{
    ColorSequenceKeypoint.new(0, Color3.fromRGB(0, 200, 255)),
    ColorSequenceKeypoint.new(1, Color3.fromRGB(100, 50, 200))
}

-- List layout for buttons
local UIListLayout = Instance.new("UIListLayout", ScrollFrame)
UIListLayout.Padding = UDim.new(0, 4)

-- Floating toggle button
local toggleButton = Instance.new("TextButton", G2L["ScreenGui_1"])
toggleButton.Size = UDim2.new(0, 60, 0, 60)
toggleButton.Position = UDim2.new(0, 10, 0, 10)
toggleButton.BackgroundColor3 = Color3.fromRGB(0, 120, 215)
toggleButton.Text = "✕"
toggleButton.TextColor3 = Color3.fromRGB(255, 255, 255)
toggleButton.TextSize = 24
toggleButton.Font = Enum.Font.SourceSansBold
local toggleCorner = Instance.new("UICorner", toggleButton)
toggleCorner.CornerRadius = UDim.new(1, 0)
local toggleGradient = Instance.new("UIGradient", toggleButton)
toggleGradient.Color = ColorSequence.new{
    ColorSequenceKeypoint.new(0, Color3.fromRGB(0, 200, 255)),
    ColorSequenceKeypoint.new(1, Color3.fromRGB(100, 50, 200))
}
local toggleBorder = Instance.new("UIStroke", toggleButton)
toggleBorder.Thickness = 2
toggleBorder.Color = Color3.fromRGB(0, 200, 255)
local toggleBorderGradient = Instance.new("UIGradient", toggleBorder)
toggleBorderGradient.Color = ColorSequence.new{
    ColorSequenceKeypoint.new(0, Color3.fromRGB(0, 200, 255)),
    ColorSequenceKeypoint.new(1, Color3.fromRGB(100, 50, 200))
}

-- Function to create toggle buttons
local function criarBotaoToggle(nome, texto, callback)
    local btn = Instance.new("TextButton", ScrollFrame)
    btn.Name = nome
    btn.BackgroundColor3 = Color3.fromRGB(60, 60, 60)
    btn.BackgroundTransparency = 1 -- Transparente
    btn.Size = UDim2.new(0, 560, 0, 40)
    btn.Text = texto .. " [OFF]"
    btn.Font = Enum.Font.SourceSansBold
    btn.TextSize = 16
    btn.TextColor3 = Color3.fromRGB(255, 255, 255)

    local btnCorner = Instance.new("UICorner", btn)
    btnCorner.CornerRadius = UDim.new(0, 8)
    local btnBorder = Instance.new("UIStroke", btn)
    btnBorder.Thickness = 2
    btnBorder.Color = Color3.fromRGB(0, 200, 255)
    local btnBorderGradient = Instance.new("UIGradient", btnBorder)
    btnBorderGradient.Color = ColorSequence.new{
        ColorSequenceKeypoint.new(0, Color3.fromRGB(0, 200, 255)),
        ColorSequenceKeypoint.new(1, Color3.fromRGB(100, 50, 200))
    }

    -- Toggle indicator
    local toggleFrame = Instance.new("Frame", btn)
    toggleFrame.Name = "ToggleIndicator"
    toggleFrame.Size = UDim2.new(0, 40, 0, 20)
    toggleFrame.Position = UDim2.new(1, -50, 0.5, -10)
    toggleFrame.BackgroundColor3 = Color3.fromRGB(100, 100, 100)
    toggleFrame.BorderSizePixel = 0
    local toggleFrameCorner = Instance.new("UICorner", toggleFrame)
    toggleFrameCorner.CornerRadius = UDim.new(1, 0)
    local toggleFrameBorder = Instance.new("UIStroke", toggleFrame)
    toggleFrameBorder.Thickness = 1
    toggleFrameBorder.Color = Color3.fromRGB(0, 200, 255)

    local toggleDot = Instance.new("Frame", toggleFrame)
    toggleDot.Name = "ToggleDot"
    toggleDot.Size = UDim2.new(0, 16, 0, 16)
    toggleDot.Position = UDim2.new(0, 2, 0.5, -8)
    toggleDot.BackgroundColor3 = Color3.fromRGB(150, 150, 150)
    toggleDot.BorderSizePixel = 0
    local toggleDotCorner = Instance.new("UICorner", toggleDot)
    toggleDotCorner.CornerRadius = UDim.new(1, 0)

    local ativo = false
    
    btn.MouseButton1Click:Connect(function()
        local success, err = pcall(function()
            ativo = not ativo
            if ativo then
                btn.Text = texto .. " [ON]"
                toggleFrame.BackgroundColor3 = Color3.fromRGB(0, 100, 0)
                toggleDot.BackgroundColor3 = Color3.fromRGB(0, 255, 0)
                toggleDot.Position = UDim2.new(1, -18, 0.5, -8)
                print(texto .. " ATIVADO!")
            else
                btn.Text = texto .. " [OFF]"
                toggleFrame.BackgroundColor3 = Color3.fromRGB(100, 100, 100)
                toggleDot.BackgroundColor3 = Color3.fromRGB(150, 150, 150)
                toggleDot.Position = UDim2.new(0, 2, 0.5, -8)
                print(texto .. " DESATIVADO!")
            end
            if callback then callback(ativo) end
        end)
        if not success then
            warn("Erro no botão " .. nome .. ": " .. err)
        end
    end)
    
    return btn
end

-- Function to create regular buttons
local function CreateButton(nome, texto, callback)
    local btn = Instance.new("TextButton", ScrollFrame)
    btn.Name = nome
    btn.BackgroundColor3 = Color3.fromRGB(60, 60, 60)
    btn.BackgroundTransparency = 1 -- Transparente
    btn.Size = UDim2.new(0, 560, 0, 40)
    btn.Text = texto
    btn.Font = Enum.Font.SourceSansBold
    btn.TextSize = 16
    btn.TextColor3 = Color3.fromRGB(255, 255, 255)

    local btnCorner = Instance.new("UICorner", btn)
    btnCorner.CornerRadius = UDim.new(0, 8)
    local btnBorder = Instance.new("UIStroke", btn)
    btnBorder.Thickness = 2
    btnBorder.Color = Color3.fromRGB(0, 200, 255)
    local btnBorderGradient = Instance.new("UIGradient", btnBorder)
    btnBorderGradient.Color = ColorSequence.new{
        ColorSequenceKeypoint.new(0, Color3.fromRGB(0, 200, 255)),
        ColorSequenceKeypoint.new(1, Color3.fromRGB(100, 50, 200))
    }

    btn.MouseButton1Click:Connect(function()
        local success, err = pcall(function()
            if callback then callback() end
        end)
        if not success then
            warn("Erro no botão " .. nome .. ": " .. err)
        end
    end)
    
    return btn
end

-- buttons
criarBotaoToggle("gema", "gemas infinito", function(state)
    local character = LocalPlayer.Character
    if character and character:FindFirstChild("Humanoid") then
        if state then
            _G.auto = true
            
            while _G.auto do
            local args = {
	7
}
game:GetService("ReplicatedStorage"):WaitForChild("Channels_F"):WaitForChild("Client_Server_F"):WaitForChild("RF"):WaitForChild("Claim_Playtime_Reward"):InvokeServer(unpack(args))
                wait(-200)
            end
        else
            _G.auto = false
            local args = {
	7
}
game:GetService("ReplicatedStorage"):WaitForChild("Channels_F"):WaitForChild("Client_Server_F"):WaitForChild("RF"):WaitForChild("Claim_Playtime_Reward"):InvokeServer(unpack(args))
            while _G.auto do
            
                wait(-200)
            end
        end
    end
end)

CreateButton("Spin", "spin infinito", function()
    local args = {
	"AddSpin=inf"
}
game:GetService("ReplicatedStorage"):WaitForChild("Remotes"):WaitForChild("MainRemote"):FireServer(unpack(args))
end)

CreateButton("coin", "coin infinito", function()
    local args = {
	"EggHatching=-inf/15000000000000/15",
	""
}
game:GetService("ReplicatedStorage"):WaitForChild("Remotes"):WaitForChild("MainRemote"):FireServer(unpack(args))
end)

-- Adjust scroll frame canvas size
UIListLayout:GetPropertyChangedSignal("AbsoluteContentSize"):Connect(function()
    local success, err = pcall(function()
        ScrollFrame.CanvasSize = UDim2.new(0, 0, 0, UIListLayout.AbsoluteContentSize.Y)
    end)
    if not success then
        warn("Erro ao ajustar CanvasSize: " .. err)
    end
end)

-- Make the frame draggable
local dragging = false
local dragInput, dragStart, startPos

local function update(input)
    local success, err = pcall(function()
        local delta = input.Position - dragStart
        G2L["main_2"].Position = UDim2.new(startPos.X.Scale, startPos.X.Offset + delta.X, startPos.Y.Scale, startPos.Y.Offset + delta.Y)
    end)
    if not success then
        warn("Erro no arrastar: " .. err)
    end
end

G2L["main_2"].InputBegan:Connect(function(input)
    local success, err = pcall(function()
        if input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch then
            dragging = true
            dragStart = input.Position
            startPos = G2L["main_2"].Position
            input.Changed:Connect(function()
                if input.UserInputState == Enum.UserInputState.End then
                    dragging = false
                end
            end)
        end
    end)
    if not success then
        warn("Erro no InputBegan: " .. err)
    end
end)

G2L["main_2"].InputChanged:Connect(function(input)
    local success, err = pcall(function()
        if input.UserInputType == Enum.UserInputType.MouseMovement or input.UserInputType == Enum.UserInputType.Touch then
            dragInput = input
        end
    end)
    if not success then
        warn("Erro no InputChanged: " .. err)
    end
end)

UserInputService.InputChanged:Connect(function(input)
    local success, err = pcall(function()
        if input == dragInput and dragging then
            update(input)
        end
    end)
    if not success then
        warn("Erro no arrastar global: " .. err)
    end
end)

-- Toggle menu animation
local isOpen = true
local function openMenu()
    local success, err = pcall(function()
        G2L["main_2"].Position = UDim2.new(0.5, -282, 1, 0)
        local tween = TweenService:Create(G2L["main_2"], TweenInfo.new(0.5, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), {Position = UDim2.new(0.5, -282, 0.5, -237)})
        tween:Play()
    end)
    if not success then
        warn("Erro na animação de abertura: " .. err)
    end
end

toggleButton.MouseButton1Click:Connect(function()
    local success, err = pcall(function()
        if isOpen then
            local tween = TweenService:Create(G2L["main_2"], TweenInfo.new(0.5, Enum.EasingStyle.Quad, Enum.EasingDirection.In), {Position = UDim2.new(0.5, -282, 1, 0)})
            tween:Play()
            isOpen = false
            toggleButton.Text = ""
        else
            openMenu()
            isOpen = true
            toggleButton.Text = ""
        end
    end)
    if not success then
        warn("Erro no toggle do menu: " .. err)
    end
end)

-- Keyboard shortcut (M)
UserInputService.InputBegan:Connect(function(input, gameProcessed)
    local success, err = pcall(function()
        if not gameProcessed and input.KeyCode == Enum.KeyCode.M then
            toggleButton:Activate()
        end
    end)
    if not success then
        warn("Erro no atalho de teclado: " .. err)
    end
end)

-- Close button functionality
G2L["CLOSE_4"].MouseButton1Click:Connect(function()
    local success, err = pcall(function()
        G2L["ScreenGui_1"]:Destroy()
    end)
    if not success then
        warn("Erro ao fechar menu: " .. err)
    end
end)

-- Initialize
openMenu()

return G2L["ScreenGui_1"]