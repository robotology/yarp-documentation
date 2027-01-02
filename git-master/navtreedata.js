/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "YARP", "index.html", [
    [ "Welcome to YARP", "index.html", "index" ],
    [ "YARP Modules", "topics.html", "topics" ],
    [ "Other Pages", "usergroup0.html", [
      [ "README", "md_src_2commands_2yarpActionsPlayer_2README.html", null ],
      [ "Introduction", "Introduction.html", [
        [ "Software for Humanoid Robots: The YARP Approach", "note_yarp_philosophy.html", [
          [ "One processor is never enough.", "note_yarp_philosophy.html#philosophy_many", null ],
          [ "Modularity.", "note_yarp_philosophy.html#philosophy_module", null ],
          [ "Minimal interference.", "note_yarp_philosophy.html#philosophy_interfere", null ],
          [ "Stopping hurts.", "note_yarp_philosophy.html#philosophy_stopping", null ],
          [ "Humility helps.", "note_yarp_philosophy.html#philosophy_humility", null ],
          [ "Exploit diversity.", "note_yarp_philosophy.html#philosophy_diversity", null ]
        ] ],
        [ "What exactly is YARP?", "what_is_yarp.html", null ]
      ] ],
      [ "Definition of Yarp terms", "yarp-terms.html", [
        [ "Properties of a YARP network", "yarp-terms.html#term_prop", null ]
      ] ],
      [ "Installation and setup", "yarp_installation.html", [
        [ "Download YARP", "download.html", [
          [ "Source Code", "download.html#download_source_code", null ],
          [ "Binary releases", "download.html#download_binary", null ],
          [ "Previous releases", "download.html#download_previous_releases", null ]
        ] ],
        [ "YARP Dependencies", "dependencies.html", [
          [ "Required Dependencies", "dependencies.html#dependencies_required", [
            [ "The ACE Library", "dependencies.html#dependencies_ace", [
              [ "The general approach to installing ACE", "dependencies.html#dependencies_ace_install", null ],
              [ "Compiling ACE on UNIX", "dependencies.html#dependencies_ace_install_unix", null ],
              [ "Compiling ACE on Windows", "dependencies.html#ace_windows", null ]
            ] ],
            [ "Eigen", "dependencies.html#dependencies_eigen", [
              [ "Linux", "dependencies.html#dependencies_eigen_linux", null ],
              [ "macOS", "dependencies.html#dependencies_eigen_macos", null ],
              [ "Windows", "dependencies.html#dependencies_eigen_windows", null ]
            ] ]
          ] ],
          [ "GUI Dependencies", "dependencies.html#dependencies_gui", [
            [ "Qt5 (Recommended)", "dependencies.html#dependencies_qt5", [
              [ "Linux", "dependencies.html#dependencies_qt5_Linux", [
                [ "Debian/Ubuntu", "dependencies.html#dependencies_qt5_debian_ubuntu", null ],
                [ "Others", "dependencies.html#dependencies_qt5_linux_others", null ]
              ] ],
              [ "Windows", "dependencies.html#dependencies_qt5_windows", null ],
              [ "macOS", "dependencies.html#dependencies_qt5_macos", null ]
            ] ]
          ] ]
        ] ],
        [ "Installing YARP", "installing_yarp.html", [
          [ "Installing YARP on GNU/Linux", "install_yarp_linux.html", [
            [ "Installation on GNU/Linux", "install_yarp_linux.html#install_on_linux", [
              [ "Install from sources", "install_yarp_linux.html#install_linux_from_sources", [
                [ "Required Dependencies", "install_yarp_linux.html#install_required_debian", null ],
                [ "Recommended Dependencies", "install_yarp_linux.html#install_recommended_debian", null ],
                [ "Suggested Dependencies", "install_yarp_linux.html#install_suggested_debian", [
                  [ "Qt5", "install_yarp_linux.html#install_qt5_debian", null ],
                  [ "QCustomPlot", "install_yarp_linux.html#install_qcustomplot_debian", null ]
                ] ],
                [ "Graphviz", "install_yarp_linux.html#install_graphviz_debian", null ],
                [ "Jpeg Library", "install_yarp_linux.html#install_jpeg_debian", null ],
                [ "GStreamer", "install_yarp_linux.html#install_gstreamer_debian", null ],
                [ "Setup your environment", "install_yarp_linux.html#set_up_your_environment_linux", null ]
              ] ]
            ] ]
          ] ],
          [ "Installing YARP on Windows", "install_yarp_windows.html", [
            [ "Installation on Windows", "install_yarp_windows.html#install_on_windows", [
              [ "Install from binaries", "install_yarp_windows.html#install_windows_from_binaries", null ],
              [ "Install from sources", "install_yarp_windows.html#install_windows_from_sources", [
                [ "Getting dependencies", "install_yarp_windows.html#getting_dependencies_windows", null ],
                [ "Setting up development environment", "install_yarp_windows.html#windows_development_environment", [
                  [ "CMake", "install_yarp_windows.html#CMake", null ],
                  [ "GIT", "install_yarp_windows.html#GIT", null ]
                ] ],
                [ "Getting the sources", "install_yarp_windows.html#getting_the_sources_windows", null ],
                [ "Create YARP project files", "install_yarp_windows.html#create_project_files_windows", null ],
                [ "Compile", "install_yarp_windows.html#compile_windows", null ],
                [ "Setup your environment", "install_yarp_windows.html#set_up_your_environment_windows", null ]
              ] ]
            ] ]
          ] ],
          [ "Installing YARP on macOS", "install_yarp_mac.html", [
            [ "Prerequisites installation", "install_yarp_mac.html#install_mac_installation_prerequisites", [
              [ "Installing Xcode", "install_yarp_mac.html#install_mac_Xcode", null ],
              [ "Installing Homebrew", "install_yarp_mac.html#install_mac_homebrew", null ]
            ] ],
            [ "Installing YARP", "install_yarp_mac.html#install_yarp", [
              [ "Installing YARP Dependencies", "install_yarp_mac.html#install_mac_YARP_Dependencies", [
                [ "[Optional]: Installing GDK PIXBUF Dependencies", "install_yarp_mac.html#install_mac_YARP_optional_GDK", null ]
              ] ],
              [ "Download and install", "install_yarp_mac.html#install_mac_YARP", [
                [ "Compile YARP using GNU Makefiles", "install_yarp_mac.html#install_mac_YARP_terminal", null ]
              ] ],
              [ "Compile YARP using Xcode", "install_yarp_mac.html#install_mac_YARP_Xcode", null ],
              [ "Environment variables configuration", "install_yarp_mac.html#environment_configuration", null ]
            ] ],
            [ "Quick YARP run test", "install_yarp_mac.html#quick_test_yarp", null ],
            [ "Check your installation", "check_your_installation.html", [
              [ "Check basic YARP functionalities", "check_your_installation.html#check_basic_functionalities", null ],
              [ "Play a recorded sequence", "check_your_installation.html#sec-play-recorded-sequence", null ]
            ] ]
          ] ],
          [ "Installing YARP on Linux, macOS or Windows with conda", "install_yarp_conda.html", [
            [ "Installation on Linux, macOS or Windows with conda", "install_yarp_conda.html#install_on_conda", [
              [ "Install from binaries", "install_yarp_conda.html#install_conda_from_binaries", null ],
              [ "Install from sources", "install_yarp_conda.html#install_conda_from_sources", [
                [ "Required Dependencies", "install_yarp_conda.html#install_required_conda", null ],
                [ "Compiling YARP", "install_yarp_conda.html#compiling_yarp", null ]
              ] ]
            ] ]
          ] ],
          [ "Check your installation", "check_your_installation.html", [
            [ "Check basic YARP functionalities", "check_your_installation.html#check_basic_functionalities", null ],
            [ "Play a recorded sequence", "check_your_installation.html#sec-play-recorded-sequence", null ]
          ] ]
        ] ],
        [ "YARP Environmental Variables", "yarp_environment.html", [
          [ "Logger and print configuration", "yarp_environment.html#autotoc_md16", null ],
          [ "Directories", "yarp_environment.html#autotoc_md17", null ],
          [ "Robot Configuration", "yarp_environment.html#autotoc_md18", null ],
          [ "UDP Carrier configuration", "yarp_environment.html#autotoc_md19", null ],
          [ "Misc configuration", "yarp_environment.html#autotoc_md20", null ],
          [ "Other", "yarp_environment.html#autotoc_md21", null ],
          [ "Deprecated Environmental Variables", "yarp_environment.html#autotoc_md22", null ],
          [ "Build system", "yarp_environment.html#autotoc_md23", null ]
        ] ],
        [ "Check your installation", "check_your_installation.html", [
          [ "Check basic YARP functionalities", "check_your_installation.html#check_basic_functionalities", null ],
          [ "Play a recorded sequence", "check_your_installation.html#sec-play-recorded-sequence", null ]
        ] ],
        [ "Advanced network settings", "yarp_cluster.html", [
          [ "iperf is your friend", "yarp_cluster.html#yarp_cluster_iperf", null ],
          [ "Checking TCP communication", "yarp_cluster.html#yarp_cluster_tcp", null ],
          [ "Checking UDP communication", "yarp_cluster.html#yarp_cluster_udp", null ],
          [ "Checking multicast communication", "yarp_cluster.html#yarp_cluster_mcast", null ],
          [ "YARP's suggestion", "yarp_cluster.html#yarp_cluster_suggest", null ],
          [ "YARP connection problems", "yarp_cluster.html#yarp_cluster_tweak", null ],
          [ "Relevant source code", "yarp_cluster.html#yarp_cluster_code", null ]
        ] ],
        [ "Docker image for Yarp", "yarp_docker.html", null ]
      ] ],
      [ "First steps with Yarp", "first_steps.html", [
        [ "Using Yarp / compiling examples", "first_steps.html#first_steps_1", null ],
        [ "creating modules / writing configuration files", "first_steps.html#first_steps_2", null ],
        [ "Controlling a robot", "first_steps.html#first_steps_3", null ],
        [ "Other stuff", "first_steps.html#first_steps_4", null ],
        [ "The very first simple example about using yarp", "companion_use.html", [
          [ "YARP companion basics", "companion_use.html#companion_basics", null ],
          [ "YARP companion advanced", "companion_use.html#companion_advanced", null ]
        ] ],
        [ "Some examples", "yarp_code_examples.html", [
          [ "Simple port example", "yarp_code_examples.html#yarp_code_example_simple", [
            [ "simple_sender", "yarp_code_examples.html#yarp_code_example_simple_sender", null ],
            [ "simple_receiver", "yarp_code_examples.html#yarp_code_example_simple_receiver", null ],
            [ "Running the example", "yarp_code_examples.html#yarp_code_example_running", null ]
          ] ],
          [ "Buffered port example", "yarp_code_examples.html#yarp_code_example_buffer", null ]
        ] ],
        [ "Compiling a YARP hello world program", "yarp_cmake_hello.html", null ],
        [ "Using CMake", "using_cmake.html", [
          [ "Hello World Example", "using_cmake.html#using_cmake_basic", null ],
          [ "Out-of-source Builds", "using_cmake.html#using_cmake_outofsource", null ],
          [ "Building a library", "using_cmake.html#using_cmake_library", null ],
          [ "Building a library and program separately", "using_cmake.html#using_cmake_split", null ]
        ] ],
        [ "The RFModule Class", "yarp_rfmodule_tutorial.html", [
          [ "Introduction", "yarp_rfmodule_tutorial.html#yarp_rfmodule_tutorial_intro", null ],
          [ "Code", "yarp_rfmodule_tutorial.html#yarp_rfmodule_tutorial_code", null ]
        ] ],
        [ "YARP config files", "yarp_config_files.html", [
          [ "A minimal config file", "yarp_config_files.html#yarp_config_file_basics", null ],
          [ "Accessing the minimal config file from code", "yarp_config_files.html#yarp_config_file_reading", null ],
          [ "A config file with sections", "yarp_config_files.html#yarp_config_file_add", null ],
          [ "Nesting configuration files", "yarp_config_files.html#yarp_config_file_nesting", null ],
          [ "Section collections", "yarp_config_files.html#yarp_config_file_lists", null ],
          [ "Combining section collections and includes", "yarp_config_files.html#yarp_config_file_includes", null ],
          [ "Combining section collections and directory includes", "yarp_config_files.html#yarp_config_file_dir_includes", null ],
          [ "Comments in config files", "yarp_config_files.html#yarp_config_file_comments", null ],
          [ "Quoting in config files", "yarp_config_files.html#yarp_config_file_quoting", null ],
          [ "Continuing across lines", "yarp_config_files.html#yarp_config_file_continue", null ],
          [ "List syntax", "yarp_config_files.html#yarp_config_list_syntax", null ],
          [ "Expansion of variables", "yarp_config_files.html#yarp_config_file_environment", null ],
          [ "Compatibility with other INI readers", "yarp_config_files.html#yarp_config_file_equals", null ],
          [ "Command line configuration switches", "yarp_config_files.html#yarp_config_command", null ],
          [ "ResourceFinder Tutorials and Specification", "yarp_resource_finder_tutorials.html", [
            [ "YARP data directories", "yarp_data_dirs.html", [
              [ "Rationale", "yarp_data_dirs.html#datafiles_rationale", null ],
              [ "Data directories contents", "yarp_data_dirs.html#datafiles_datadirs", [
                [ "Linux", "yarp_data_dirs.html#datafiles_lin", null ],
                [ "Windows", "yarp_data_dirs.html#datafiles_win", null ],
                [ "MacOS", "yarp_data_dirs.html#datafiles_macos", null ]
              ] ],
              [ "ResourceFinder Search policy", "yarp_data_dirs.html#datafiles_searchpolicy", [
                [ "Contexts and Robots files", "yarp_data_dirs.html#datafiles_contextsrobots", [
                  [ "Shadowing", "yarp_data_dirs.html#datafiles_shadow", null ]
                ] ],
                [ "Plugins Manifest files", "yarp_data_dirs.html#datafiles_plugins", null ],
                [ "Application Deployment files", "yarp_data_dirs.html#datafiles_applications", null ]
              ] ],
              [ "Managing data files: the yarp-config utility", "yarp_data_dirs.html#managing_data_files", null ],
              [ "3rd party packages (for developers)", "yarp_data_dirs.html#datafiles_3rdparty", [
                [ "Installed packages", "yarp_data_dirs.html#datafiles_installedpkgs", null ],
                [ "Extending the search path", "yarp_data_dirs.html#datafiles_extendsearch", null ]
              ] ]
            ] ],
            [ "The ResourceFinder Specification", "resource_finder_spec.html", [
              [ "Directories used by ResourceFinder", "resource_finder_spec.html#autotoc_md26", null ],
              [ "Configuration Files", "resource_finder_spec.html#autotoc_md27", null ],
              [ "Data directories contents", "resource_finder_spec.html#autotoc_md29", [
                [ "Contexts and Robots files", "resource_finder_spec.html#autotoc_md30", null ],
                [ "Plugins Manifest Files", "resource_finder_spec.html#autotoc_md31", null ],
                [ "Application deployment files", "resource_finder_spec.html#autotoc_md32", null ]
              ] ],
              [ "Generation of the search path", "resource_finder_spec.html#autotoc_md33", null ],
              [ "3rd party packages", "resource_finder_spec.html#autotoc_md34", [
                [ "Installed packages", "resource_finder_spec.html#autotoc_md35", [
                  [ "Uninstalled packages", "resource_finder_spec.html#autotoc_md36", null ],
                  [ "Packages that want to keep their stuff in their own data directory", "resource_finder_spec.html#autotoc_md37", null ]
                ] ]
              ] ]
            ] ],
            [ "The ResourceFinder Class (basic)", "yarp_resource_finder_basic.html", [
              [ "Introduction", "yarp_resource_finder_basic.html#rf_basic_intro", null ],
              [ "Discussion", "yarp_resource_finder_basic.html#rf_basic_discussion", null ],
              [ "Code", "yarp_resource_finder_basic.html#rf_basic_code", null ]
            ] ],
            [ "The ResourceFinder Class (advanced)", "yarp_resource_finder_advanced.html", [
              [ "Introduction", "yarp_resource_finder_advanced.html#sec_intro", null ],
              [ "Discussion", "yarp_resource_finder_advanced.html#sec_final-discussion", null ],
              [ "Code", "yarp_resource_finder_advanced.html#sec_code", null ]
            ] ],
            [ "How to install files for the ResourceFinder", "yarp_resource_finder_installation.html", [
              [ "Introduction", "yarp_resource_finder_installation.html#rf_install_intro", null ],
              [ "Files to be installed", "yarp_resource_finder_installation.html#rf_install_files", null ],
              [ "CMake to the rescue", "yarp_resource_finder_installation.html#rf_install_cmake", null ],
              [ "Notes", "yarp_resource_finder_installation.html#rf_install_finalnotes", null ],
              [ "Code", "yarp_resource_finder_installation.html#rf_code", null ]
            ] ]
          ] ]
        ] ],
        [ "YARP data directories", "yarp_data_dirs.html", [
          [ "Rationale", "yarp_data_dirs.html#datafiles_rationale", null ],
          [ "Data directories contents", "yarp_data_dirs.html#datafiles_datadirs", [
            [ "Linux", "yarp_data_dirs.html#datafiles_lin", null ],
            [ "Windows", "yarp_data_dirs.html#datafiles_win", null ],
            [ "MacOS", "yarp_data_dirs.html#datafiles_macos", null ]
          ] ],
          [ "ResourceFinder Search policy", "yarp_data_dirs.html#datafiles_searchpolicy", [
            [ "Contexts and Robots files", "yarp_data_dirs.html#datafiles_contextsrobots", [
              [ "Shadowing", "yarp_data_dirs.html#datafiles_shadow", null ]
            ] ],
            [ "Plugins Manifest files", "yarp_data_dirs.html#datafiles_plugins", null ],
            [ "Application Deployment files", "yarp_data_dirs.html#datafiles_applications", null ]
          ] ],
          [ "Managing data files: the yarp-config utility", "yarp_data_dirs.html#managing_data_files", null ],
          [ "3rd party packages (for developers)", "yarp_data_dirs.html#datafiles_3rdparty", [
            [ "Installed packages", "yarp_data_dirs.html#datafiles_installedpkgs", null ],
            [ "Extending the search path", "yarp_data_dirs.html#datafiles_extendsearch", null ]
          ] ]
        ] ],
        [ "ResourceFinder Tutorials and Specification", "yarp_resource_finder_tutorials.html", [
          [ "YARP data directories", "yarp_data_dirs.html", [
            [ "Rationale", "yarp_data_dirs.html#datafiles_rationale", null ],
            [ "Data directories contents", "yarp_data_dirs.html#datafiles_datadirs", [
              [ "Linux", "yarp_data_dirs.html#datafiles_lin", null ],
              [ "Windows", "yarp_data_dirs.html#datafiles_win", null ],
              [ "MacOS", "yarp_data_dirs.html#datafiles_macos", null ]
            ] ],
            [ "ResourceFinder Search policy", "yarp_data_dirs.html#datafiles_searchpolicy", [
              [ "Contexts and Robots files", "yarp_data_dirs.html#datafiles_contextsrobots", [
                [ "Shadowing", "yarp_data_dirs.html#datafiles_shadow", null ]
              ] ],
              [ "Plugins Manifest files", "yarp_data_dirs.html#datafiles_plugins", null ],
              [ "Application Deployment files", "yarp_data_dirs.html#datafiles_applications", null ]
            ] ],
            [ "Managing data files: the yarp-config utility", "yarp_data_dirs.html#managing_data_files", null ],
            [ "3rd party packages (for developers)", "yarp_data_dirs.html#datafiles_3rdparty", [
              [ "Installed packages", "yarp_data_dirs.html#datafiles_installedpkgs", null ],
              [ "Extending the search path", "yarp_data_dirs.html#datafiles_extendsearch", null ]
            ] ]
          ] ],
          [ "The ResourceFinder Specification", "resource_finder_spec.html", [
            [ "Directories used by ResourceFinder", "resource_finder_spec.html#autotoc_md26", null ],
            [ "Configuration Files", "resource_finder_spec.html#autotoc_md27", null ],
            [ "Data directories contents", "resource_finder_spec.html#autotoc_md29", [
              [ "Contexts and Robots files", "resource_finder_spec.html#autotoc_md30", null ],
              [ "Plugins Manifest Files", "resource_finder_spec.html#autotoc_md31", null ],
              [ "Application deployment files", "resource_finder_spec.html#autotoc_md32", null ]
            ] ],
            [ "Generation of the search path", "resource_finder_spec.html#autotoc_md33", null ],
            [ "3rd party packages", "resource_finder_spec.html#autotoc_md34", [
              [ "Installed packages", "resource_finder_spec.html#autotoc_md35", [
                [ "Uninstalled packages", "resource_finder_spec.html#autotoc_md36", null ],
                [ "Packages that want to keep their stuff in their own data directory", "resource_finder_spec.html#autotoc_md37", null ]
              ] ]
            ] ]
          ] ],
          [ "The ResourceFinder Class (basic)", "yarp_resource_finder_basic.html", [
            [ "Introduction", "yarp_resource_finder_basic.html#rf_basic_intro", null ],
            [ "Discussion", "yarp_resource_finder_basic.html#rf_basic_discussion", null ],
            [ "Code", "yarp_resource_finder_basic.html#rf_basic_code", null ]
          ] ],
          [ "The ResourceFinder Class (advanced)", "yarp_resource_finder_advanced.html", [
            [ "Introduction", "yarp_resource_finder_advanced.html#sec_intro", null ],
            [ "Discussion", "yarp_resource_finder_advanced.html#sec_final-discussion", null ],
            [ "Code", "yarp_resource_finder_advanced.html#sec_code", null ]
          ] ],
          [ "How to install files for the ResourceFinder", "yarp_resource_finder_installation.html", [
            [ "Introduction", "yarp_resource_finder_installation.html#rf_install_intro", null ],
            [ "Files to be installed", "yarp_resource_finder_installation.html#rf_install_files", null ],
            [ "CMake to the rescue", "yarp_resource_finder_installation.html#rf_install_cmake", null ],
            [ "Notes", "yarp_resource_finder_installation.html#rf_install_finalnotes", null ],
            [ "Code", "yarp_resource_finder_installation.html#rf_code", null ]
          ] ]
        ] ],
        [ "Configuring your external build", "yarp_external_build.html", [
          [ "Install data files inside directories specific for your project", "yarp_external_build.html#data-files-inside-specific-directories", null ]
        ] ],
        [ "The YARP motor control interfaces", "yarp_motor_control.html", [
          [ "Motor control.", "yarp_motor_control.html#yarp_motorcontrol_base", null ]
        ] ],
        [ "Standard data representation format", "data_rep.html", [
          [ "The NetType data-types", "data_rep.html#data_rep_base", null ],
          [ "Binary format", "data_rep.html#data_rep_bin", null ],
          [ "Text format", "data_rep.html#data_rep_text", null ],
          [ "Examples", "data_rep.html#data_rep_mapping", null ],
          [ "In practice", "data_rep.html#data_rep_code", [
            [ "Command-line mapping", "data_rep.html#data_rep_code_cmd", null ],
            [ "Configuration-file mapping", "data_rep.html#data_rep_code_config", null ]
          ] ]
        ] ]
      ] ],
      [ "Ports and connections", "yarp_ports_documentation.html", [
        [ "Getting Started with YARP Ports", "note_ports.html", [
          [ "A network of ports", "note_ports.html#note_ports_network", null ],
          [ "A worked example", "note_ports.html#note_ports_example", null ],
          [ "Taking a closer look", "note_ports.html#note_ports_closer", null ]
        ] ],
        [ "Port Power, Going Further with Ports", "port_expert.html", [
          [ "Streaming messages", "port_expert.html#port_expert_basic", null ],
          [ "Decoupling sender/receiver timing", "port_expert.html#port_expert_timing", null ],
          [ "Polling ports", "port_expert.html#port_expert_polling", null ],
          [ "Getting a callback", "port_expert.html#port_expert_callbacks", null ],
          [ "Getting replies", "port_expert.html#port_expert_reply", null ],
          [ "Datatypes", "port_expert.html#port_expert_data", null ],
          [ "Carriers", "port_expert.html#port_expert_carriers", null ]
        ] ],
        [ "Specialized RPC ports", "rpc_ports.html", [
          [ "RPC using regular YARP ports", "rpc_ports.html#rpc_ports_basics", null ],
          [ "RPC using specialized YARP ports", "rpc_ports.html#rpc_ports_special", null ],
          [ "Monitoring RPC communication", "rpc_ports.html#rpc_ports_sniffing", null ]
        ] ],
        [ "Persistent connections", "persistent_connections.html", [
          [ "An example of a persistent connection", "persistent_connections.html#persistent_connections_example", null ],
          [ "Listing persistent connections", "persistent_connections.html#persistent_connections_list", null ],
          [ "Getting rid of a persistent connection", "persistent_connections.html#persistent_connections_remove", null ],
          [ "Persistence via topics", "persistent_connections.html#persistent_connections_topics", null ],
          [ "Listing topics", "persistent_connections.html#persistent_connections_topics_list", null ],
          [ "Removing topics", "persistent_connections.html#persistent_connections_topics_remove", null ],
          [ "Using persistent connections from code", "persistent_connections.html#persistent_connections_code", null ]
        ] ],
        [ "The administrative interface to YARP ports", "port_admin.html", [
          [ "help", "port_admin.html#port_admin_help", null ],
          [ "addConnection", "port_admin.html#port_admin_add", null ],
          [ "delConnection", "port_admin.html#port_admin_del", null ],
          [ "listConnectionsIn / listConnectionsOut / getConnectionInfoIn / getConnectionInfoOut", "port_admin.html#port_admin_list", null ],
          [ "getAdminProtocolVersion", "port_admin.html#port_admin_ver", null ],
          [ "attachPortmonitorIn / attachPortmonitorOut / detachPortmonitorIn / detachPortmonitorOut", "port_admin.html#port_admin_portmonitor", null ],
          [ "setPortmonitorParamsIn / setPortmonitorParamsOut / getPortmonitorParamsIn / getPortmonitorParamsOut", "port_admin.html#port_admin_portmonitor_params", null ],
          [ "setConnectionParamsIn / setConnectionParamsOut / getConnectionParamsIn / getConnectionParamsOut", "port_admin.html#port_admin_connection_params", null ],
          [ "getPortInfo", "port_admin.html#port_admin_info", null ],
          [ "getConnectionQosIn / getConnectionQosOut / setConnectionQosIn / setConnectionQosOut / setProcessScheduling", "port_admin.html#port_admin_qos", null ]
        ] ],
        [ "YARP port authentication", "yarp_port_auth.html", [
          [ "How to use the port authentication mechanism", "yarp_port_auth.html#yarp_port_auth_usage", null ],
          [ "Remarks", "yarp_port_auth.html#yarp_port_auth_remarks", null ],
          [ "Final note", "yarp_port_auth.html#yarp_port_auth_final", null ]
        ] ],
        [ "Channel Prioritization", "channelprioritization.html", [
          [ "Contents", "channelprioritization.html#content", null ],
          [ "Why channel prioritization?", "channelprioritization.html#why", null ],
          [ "How does prioritization work?", "channelprioritization.html#how", null ],
          [ "An example", "channelprioritization.html#example", null ]
        ] ],
        [ "Buffering Policies in YARP", "yarp_buffering.html", [
          [ "Life-cycle: writing to a port", "yarp_buffering.html#s_buffering_writing", null ],
          [ "Life-cycle: reading from a port", "yarp_buffering.html#s_buffering_reading", null ],
          [ "Getting Started with YARP Ports", "note_ports.html", [
            [ "A network of ports", "note_ports.html#note_ports_network", null ],
            [ "A worked example", "note_ports.html#note_ports_example", null ],
            [ "Taking a closer look", "note_ports.html#note_ports_closer", null ]
          ] ],
          [ "Port Power, Going Further with Ports", "port_expert.html", [
            [ "Streaming messages", "port_expert.html#port_expert_basic", null ],
            [ "Decoupling sender/receiver timing", "port_expert.html#port_expert_timing", null ],
            [ "Polling ports", "port_expert.html#port_expert_polling", null ],
            [ "Getting a callback", "port_expert.html#port_expert_callbacks", null ],
            [ "Getting replies", "port_expert.html#port_expert_reply", null ],
            [ "Datatypes", "port_expert.html#port_expert_data", null ],
            [ "Carriers", "port_expert.html#port_expert_carriers", null ]
          ] ]
        ] ],
        [ "YARP ports from your browser", "yarp_http.html", [
          [ "Index page", "yarp_http.html#yarp_http_index", null ],
          [ "Sending data", "yarp_http.html#yarp_http_data", null ],
          [ "Receiving (low-bandwidth) data", "yarp_http.html#yarp_http_recv", null ],
          [ "Viewing images in a browser", "yarp_http.html#yarp_http_recv_images", null ],
          [ "Custom content", "yarp_http.html#yarp_http_custom", null ]
        ] ]
      ] ],
      [ "The name server protocol", "name_server.html", [
        [ "The name server is just another Port", "name_server.html#name_server_port", null ],
        [ "What the name server stores", "name_server.html#name_server_content", null ],
        [ "The nameserver commands", "name_server.html#all_yarpserver_commands", [
          [ "query", "name_server.html#protocol_name_query", null ],
          [ "register", "name_server.html#protocol_name_register", null ],
          [ "unregister", "name_server.html#protocol_name_unregister", null ],
          [ "list", "name_server.html#protocol_name_list", null ],
          [ "set", "name_server.html#protocol_name_set", null ],
          [ "get", "name_server.html#protocol_name_get", null ],
          [ "check", "name_server.html#protocol_name_check", null ],
          [ "route", "name_server.html#protocol_name_route", null ],
          [ "bot query", "name_server.html#protocol_name_bot_query", null ],
          [ "bot list", "name_server.html#protocol_name_bot_list", null ]
        ] ],
        [ "Finding the name server", "name_server.html#name_server_discovery", null ],
        [ "Name server namespaces", "name_server.html#name_server_namespaces", null ],
        [ "An older name server protocol", "name_server.html#name_server_history", null ],
        [ "Additional infos", "name_server.html#additional_info_namserver", null ],
        [ "Port and connection protocols", "yarp_protocol.html", [
          [ "The connection protocol", "yarp_protocol.html#yarp_connection_protocol", [
            [ "Connection phases", "yarp_protocol.html#connection_phases", null ],
            [ "The \"tcp\" carrier", "yarp_protocol.html#carrier_tcp", null ],
            [ "The \"udp\" carrier", "yarp_protocol.html#carrier_udp", null ],
            [ "The \"mcast\" carrier", "yarp_protocol.html#carrier_mcast", null ],
            [ "The \"text\" carrier", "yarp_protocol.html#carrier_text", null ],
            [ "The \"shmem\" carrier", "yarp_protocol.html#proto_shmem", null ],
            [ "The \"local\" carrier", "yarp_protocol.html#carrier_local", null ],
            [ "Known protocol specifiers", "yarp_protocol.html#carrier_known", null ]
          ] ],
          [ "Port commands", "yarp_protocol.html#yarp_protocol_port", null ],
          [ "YARP URIs", "yarp_protocol.html#yarp_uri", null ],
          [ "Carriers supported", "yarp_protocol.html#yarp_carriers", null ],
          [ "Manually interacting with ports", "yarp_protocol.html#note_manually", null ]
        ] ],
        [ "Using YARP without a name server", "yarp_without_nameserver.html", null ],
        [ "YARP without YARP", "yarp_without_yarp.html", [
          [ "Test scenario", "yarp_without_yarp.html#yarp_without_yarp_test", null ],
          [ "Talking to a Port", "yarp_without_yarp.html#yarp_without_yarp_begin", null ],
          [ "Talking to a Port's owner", "yarp_without_yarp.html#yarp_without_yarp_owner", null ],
          [ "Writing commands from code", "yarp_without_yarp.html#yarp_without_yarp_python_rpc", null ],
          [ "Listening to a Port's owner", "yarp_without_yarp.html#yarp_without_yarp_listening", null ],
          [ "Talking to the name server", "yarp_without_yarp.html#yarp_without_yarp_name", null ],
          [ "Binary messages", "yarp_without_yarp.html#yarp_without_yarp_binary", null ]
        ] ]
      ] ],
      [ "Using IDLs in Yarp (and also ROS)", "idls.html", [
        [ "List of IDLs (Interface Description Languages) used in YARP", "idls.html#idls_list", null ],
        [ "Thrift", "idl_thrift.html", [
          [ "Thrift IDL in YARP tutorials", "idl_thrift.html#idl_thrift_tutorials", null ],
          [ "Thrift IDL in YARP: writing a portable", "thrift_tutorial_portable.html", [
            [ "Introduction", "thrift_tutorial_portable.html#thrift_tutorial_portable_intro", null ],
            [ "Thrift definition for <tt>SharedData</tt>", "thrift_tutorial_portable.html#thrift_tutorial_portable_thirft", null ],
            [ "Code", "thrift_tutorial_portable.html#thrift_tutorial_portable_code", null ],
            [ "Using CMake", "thrift_tutorial_portable.html#thrift_tutorial_portable_using_cmake", null ],
            [ "Related Tutorials", "thrift_tutorial_portable.html#thrift_tutorial_portable_related_tutorials", null ]
          ] ],
          [ "Thrift IDL in YARP: simple tutorial", "thrift_tutorial_simple.html", [
            [ "Introduction", "thrift_tutorial_simple.html#thrift_tutorial_simple_intro", null ],
            [ "Step One: Interface Definition", "thrift_tutorial_simple.html#thrift_tutorial_simple_thriftfile", null ],
            [ "Step Two: Source code generation", "thrift_tutorial_simple.html#sec_generation", null ],
            [ "Step Three: Interface Implementation", "thrift_tutorial_simple.html#thrift_tutorial_simple_server", null ],
            [ "Client use", "thrift_tutorial_simple.html#thrift_tutorial_simple_client", null ],
            [ "Implementing the server as a RFModule", "thrift_tutorial_simple.html#thrift_tutorial_simple_module", null ],
            [ "Complete example", "thrift_tutorial_simple.html#thrift_tutorial_simple_completex", null ]
          ] ],
          [ "Thrift IDL in YARP: advanced tutorial", "thrift_tutorial.html", [
            [ "Introduction", "thrift_tutorial.html#thrift_tutorial_intro", null ],
            [ "Language Reference", "thrift_tutorial.html#thrift_tutorial_language", [
              [ "Base Types", "thrift_tutorial.html#thrift_tutorial_subs_basetypes", null ],
              [ "Containers", "thrift_tutorial.html#thrift_tutorial_subs_containers", null ],
              [ "Structs", "thrift_tutorial.html#thrift_tutorial_subs_structs", null ],
              [ "Typedefs", "thrift_tutorial.html#thrift_tutorial_subs_typedef", null ],
              [ "Constants", "thrift_tutorial.html#thrift_tutorial_subs_const", null ],
              [ "Enums", "thrift_tutorial.html#thrift_tutorial_subs_enums", null ],
              [ "Namespaces", "thrift_tutorial.html#thrift_tutorial_subs_namespace", null ],
              [ "Includes", "thrift_tutorial.html#thrift_tutorial_subs_include", null ],
              [ "Services", "thrift_tutorial.html#thrift_tutorial_subs_services", null ],
              [ "Comments", "thrift_tutorial.html#thrift_tutorial_subs_comments", null ],
              [ "Code generation", "thrift_tutorial.html#thrift_tutorial_codegen", null ]
            ] ],
            [ "Server implementation", "thrift_tutorial.html#thrift_tutorial_server", null ],
            [ "Client Use", "thrift_tutorial.html#thrift_tutorial_client", null ],
            [ "Complete example", "thrift_tutorial.html#thrift_tutorial_completex", null ]
          ] ],
          [ "Thrift IDL in YARP: editing structures remotely", "thrift_editor.html", null ],
          [ "Thrift IDL in YARP: monitoring a connection", "thrift_monitor.html", [
            [ "Using thrift client", "thrift_monitor.html#autotoc_md24", null ],
            [ "Using yarp rpc or custom clients", "thrift_monitor.html#autotoc_md25", null ]
          ] ]
        ] ]
      ] ],
      [ "Logging with YARP", "yarp_logging.html", [
        [ "Log Levels", "yarp_logging.html#yarplog_levels", null ],
        [ "Generic Macros", "yarp_logging.html#yarplog_generic_macros", null ],
        [ "Components", "yarp_logging.html#yarplog_components", null ],
        [ "Id", "yarp_logging.html#yarplog_Id", null ],
        [ "External timestamp", "yarp_logging.html#yarplog_external_timestamp", null ],
        [ "Limited Macros", "yarp_logging.html#yarplog_limited_macros", null ],
        [ "Assert", "yarp_logging.html#yarplog_assert", null ],
        [ "Configuration", "yarp_logging.html#yarplog_configuration", null ],
        [ "Advanced", "yarp_logging.html#yarplog_advanced", null ],
        [ "Recommendations", "yarp_logging.html#yarplog_recomm", null ]
      ] ],
      [ "Using YARP from python, java, C#, and other languages", "yarp_swig.html", [
        [ "Overview of steps needed", "yarp_swig.html#yarp_swig_install", null ],
        [ "Installing SWIG on Linux", "yarp_swig.html#yarp_swig_linux", null ],
        [ "Installing SWIG on OSX", "yarp_swig.html#yarp_swig_osx", null ],
        [ "Installing SWIG on Windows", "yarp_swig.html#yarp_swig_windows", null ],
        [ "YARP for Java", "yarp_swig.html#yarp_swig_java", null ],
        [ "YARP for Python", "yarp_swig.html#yarp_swig_python", null ],
        [ "YARP for Matlab", "yarp_swig.html#yarp_swig_matlab", null ],
        [ "YARP for Octave", "yarp_swig.html#yarp_swig_octave", null ],
        [ "YARP for Lua", "yarp_swig.html#yarp_swig_lua", null ],
        [ "YARP for Perl5", "yarp_swig.html#yarp_swig_perl", null ],
        [ "Configuring YARP language bindings", "yarp_swig.html#yarp_swig_configure", [
          [ "Configure bindings while compiling YARP", "yarp_swig.html#yarp_swig_configure_main_build", null ],
          [ "Configure bindings to build separately from YARP", "yarp_swig.html#yarp_swig_configure_separate_build", null ],
          [ "Configuration troubleshooting", "yarp_swig.html#yarp_swig_configure_troubleshooting", null ]
        ] ],
        [ "Compiling YARP language bindings", "yarp_swig.html#yarp_swig_compile", null ],
        [ "Running programs that use the YARP language bindings", "yarp_swig.html#yarp_swig_run", null ],
        [ "Available classes and methods", "yarp_swig.html#yarp_swig_api", null ]
      ] ],
      [ "Tutorials", "yarp-tutorials.html", [
        [ "Yarp Tutorials", "yarp-tutorials.html#YARPTutorials", null ],
        [ "Using YARP and CMake in your projects:", "yarp-tutorials.html#tutorial_cmake", null ],
        [ "Using YARP ports for communication:", "yarp-tutorials.html#tutorial_ports", null ],
        [ "Make sure you understand how to control YARP buffering policies the life-cycle of messages:", "yarp-tutorials.html#tutorial_buffering", null ],
        [ "How to write a standard module, search and install configuration files:", "yarp-tutorials.html#tutorial_rfmodule", null ],
        [ "Using the Thrift IDL to define data types and interfaces:", "yarp-tutorials.html#tutorial_thrift", null ],
        [ "Using YARP devices:", "yarp-tutorials.html#tutorial_devices", null ],
        [ "More software tutorials:", "yarp-tutorials.html#tutorial_other", null ],
        [ "Communication protocol details:", "yarp-tutorials.html#tutorial_protocols", null ],
        [ "YARP implementation:", "yarp-tutorials.html#tutorial_implementations", null ],
        [ "Yarp GUIs/Apps Tutorials", "yarp-tutorials.html#YarpGUIsTutorials", null ]
      ] ],
      [ "Robot Testing Framework (and plugins)", "robottestingframework_plugins.html", [
        [ "Compilation and installation", "robottestingframework_plugins.html#autotoc_md64", null ],
        [ "Available plugins", "robottestingframework_plugins.html#autotoc_md65", null ]
      ] ],
      [ "Extending Yarp: A trip through the guts of YARP", "yarp_guts.html", [
        [ "Behind the facade", "yarp_guts.html#yarp_guts_facade", null ],
        [ "Summary of important implementation classes", "yarp_guts.html#yarp_guts_summary", null ],
        [ "Port creation", "yarp_guts.html#yarp_guts_create", null ],
        [ "Connection creation", "yarp_guts.html#yarp_guts_connect", null ],
        [ "Multicast elections", "yarp_guts.html#yarp_guts_mcast", null ]
      ] ],
      [ "YARP Logos", "yarp_logos.html", null ],
      [ "Yarp Doxygen Documentation", "writing_documentation.html", [
        [ "code documentation", "writing_documentation.html#code_doc", null ],
        [ "non-code documentation", "writing_documentation.html#non-code_doc", null ]
      ] ],
      [ "Ominous but Enigmatic Warning", "warning.html", null ],
      [ "YARP <yarp-4.2.0> (UNRELEASED)", "yarp_4_2_0.html", [
        [ "YARP <yarp-4.2.0> Release Notes", "yarp_4_2_0.html#autotoc_md91", [
          [ "Important Changes", "yarp_4_2_0.html#autotoc_md92", [
            [ "Libraries", "yarp_4_2_0.html#autotoc_md93", [
              [ "<tt>YARP_gsl</tt>", "yarp_4_2_0.html#autotoc_md94", null ],
              [ "<tt>YARP_eigen</tt>", "yarp_4_2_0.html#autotoc_md95", null ]
            ] ]
          ] ]
        ] ]
      ] ],
      [ "YARP <yarp-4.1.0> (2026-12-15)", "yarp_4_1_0.html", [
        [ "YARP <yarp-4.1.0> Release Notes", "yarp_4_1_0.html#autotoc_md1189", [
          [ "Important Changes", "yarp_4_1_0.html#autotoc_md1190", [
            [ "Breaking changes", "yarp_4_1_0.html#autotoc_md1191", null ],
            [ "libYARP_profiler", "yarp_4_1_0.html#autotoc_md1192", null ],
            [ "libYARP_os", "yarp_4_1_0.html#autotoc_md1193", null ],
            [ "libYARP_sig", "yarp_4_1_0.html#autotoc_md1194", null ],
            [ "libYARP_math", "yarp_4_1_0.html#autotoc_md1195", null ],
            [ "libYARP_dev", "yarp_4_1_0.html#autotoc_md1196", null ],
            [ "libYARP_serversql", "yarp_4_1_0.html#autotoc_md1197", null ],
            [ "libYARP_manager", "yarp_4_1_0.html#autotoc_md1198", null ],
            [ "yarpmanager", "yarp_4_1_0.html#autotoc_md1199", null ],
            [ "thrift generator", "yarp_4_1_0.html#autotoc_md1200", null ],
            [ "devices", "yarp_4_1_0.html#autotoc_md1201", [
              [ "<tt>JoypadControl_nws_yarp</tt>", "yarp_4_1_0.html#autotoc_md1202", null ]
            ] ],
            [ "carriers", "yarp_4_1_0.html#autotoc_md1203", [
              [ "shmem", "yarp_4_1_0.html#autotoc_md1204", null ]
            ] ],
            [ "Commands", "yarp_4_1_0.html#autotoc_md1205", null ],
            [ "GUIs", "yarp_4_1_0.html#autotoc_md1206", [
              [ "<tt>yarpmanager</tt>", "yarp_4_1_0.html#autotoc_md1207", null ]
            ] ],
            [ "bindings", "yarp_4_1_0.html#autotoc_md1208", null ],
            [ "Build system", "yarp_4_1_0.html#autotoc_md1209", null ],
            [ "Github workflows", "yarp_4_1_0.html#autotoc_md1210", null ]
          ] ],
          [ "Contributors", "yarp_4_1_0.html#autotoc_md1211", null ]
        ] ]
      ] ],
      [ "YARP ChangeLog", "changelog.html", [
        [ "YARP 4.0 Series", "changelog.html#yarp_4_0_series", null ],
        [ "YARP 3.12 Series", "changelog.html#yarp_3_12_series", null ],
        [ "YARP 3.11 Series", "changelog.html#yarp_3_11_series", null ],
        [ "YARP 3.10 Series", "changelog.html#yarp_3_10_series", null ],
        [ "YARP 3.9 Series", "changelog.html#yarp_3_9_series", null ],
        [ "YARP 3.8 Series", "changelog.html#yarp_3_8_series", null ],
        [ "YARP 3.7 Series", "changelog.html#yarp_3_7_series", null ],
        [ "YARP 3.6 Series", "changelog.html#yarp_3_6_series", null ],
        [ "YARP 3.5 Series", "changelog.html#yarp_3_5_series", null ],
        [ "YARP 3.4 Series", "changelog.html#yarp_3_4_series", null ],
        [ "YARP 3.3 Series", "changelog.html#yarp_3_3_series", null ],
        [ "YARP 3.2 Series", "changelog.html#yarp_3_2_series", null ],
        [ "YARP 3.1 Series", "changelog.html#yarp_3_1_series", null ],
        [ "YARP 3.0 Series", "changelog.html#yarp_3_0_series", null ],
        [ "YARP 2.3.72 Series", "changelog.html#yarp_2_3_72_series", null ],
        [ "YARP 2.3.70 Series", "changelog.html#yarp_2_3_70_series", null ],
        [ "YARP 2.3.68 Series", "changelog.html#yarp_2_3_68_series", null ],
        [ "YARP 2.3.66 Series", "changelog.html#yarp_2_3_66_series", null ],
        [ "YARP 2.3.65 Series", "changelog.html#yarp_2_3_65_series", null ],
        [ "Older YARP Releases", "changelog.html#yarp_older_releases", null ],
        [ "YARP 4.0.2 (2026-11-10)", "v4_0_2.html", [
          [ "YARP 4.0.2 Release Notes", "v4_0_2.html#autotoc_md1179", [
            [ "Build system", "v4_0_2.html#autotoc_md1186", null ],
            [ "CI", "v4_0_2.html#autotoc_md1187", null ],
            [ "Contributors", "v4_0_2.html#autotoc_md1188", null ]
          ] ]
        ] ],
        [ "YARP 4.0.1 (2026-09-07)", "v4_0_1.html", [
          [ "YARP 4.0.1 Release Notes", "v4_0_1.html#autotoc_md1172", [
            [ "CI", "v4_0_1.html#autotoc_md1175", null ],
            [ "Commands", "v4_0_1.html#autotoc_md1176", [
              [ "libYARP_dev", "v4_0_1.html#autotoc_md1173", null ],
              [ "libYARP_os", "v4_0_1.html#autotoc_md1174", null ],
              [ "<tt>yarpidl_thrift</tt>", "v4_0_1.html#autotoc_md1177", null ]
            ] ],
            [ "Contributors", "v4_0_1.html#autotoc_md1178", null ]
          ] ]
        ] ],
        [ "YARP 3.12.3 (2026-07-15)", "v3_12_3.html", [
          [ "YARP 3.12.3 Release Notes", "v3_12_3.html#autotoc_md534", [
            [ "libYARP_sig", "v3_12_3.html#autotoc_md535", null ],
            [ "libYARP_dev", "v3_12_3.html#autotoc_md536", null ],
            [ "libYARP_os", "v3_12_3.html#autotoc_md537", null ],
            [ "devices", "v3_12_3.html#autotoc_md538", null ],
            [ "Bindings", "v3_12_3.html#autotoc_md539", null ],
            [ "Commands", "v3_12_3.html#autotoc_md540", [
              [ "<tt>yarpAudioPlayer</tt>", "v3_12_3.html#autotoc_md541", null ],
              [ "<tt>yarprobotinterface</tt>", "v3_12_3.html#autotoc_md542", null ]
            ] ],
            [ "GUIs", "v3_12_3.html#autotoc_md543", [
              [ "<tt>yarpmanager</tt>", "v3_12_3.html#autotoc_md544", null ]
            ] ],
            [ "Contributors", "v3_12_3.html#autotoc_md545", null ]
          ] ]
        ] ],
        [ "YARP 3.12.2 (2025-12-10)", "v3_12_2.html", [
          [ "YARP 3.12.2 Release Notes", "v3_12_2.html#autotoc_md524", [
            [ "libYARP_dev", "v3_12_2.html#autotoc_md525", null ],
            [ "Devices", "v3_12_2.html#autotoc_md526", [
              [ "MultipleAnalogSensorsRemapper", "v3_12_2.html#autotoc_md527", null ]
            ] ],
            [ "Tests", "v3_12_2.html#autotoc_md528", null ],
            [ "Commands", "v3_12_2.html#autotoc_md529", [
              [ "<tt>yarpActionsPlayer</tt>", "v3_12_2.html#autotoc_md530", null ]
            ] ],
            [ "Bindings", "v3_12_2.html#autotoc_md531", null ],
            [ "Other", "v3_12_2.html#autotoc_md532", null ],
            [ "Contributors", "v3_12_2.html#autotoc_md533", null ]
          ] ]
        ] ],
        [ "YARP 3.12.1 (2025-08-26)", "v3_12_1.html", [
          [ "YARP 3.12.1 Release Notes", "v3_12_1.html#autotoc_md501", [
            [ "New Features", "v3_12_1.html#autotoc_md502", [
              [ "yarpRerun", "v3_12_1.html#autotoc_md503", null ],
              [ "yarpRobotDescriptionInfo", "v3_12_1.html#autotoc_md504", null ],
              [ "Library", "v3_12_1.html#autotoc_md505", [
                [ "<tt>libYARP_os</tt>", "v3_12_1.html#autotoc_md506", null ]
              ] ],
              [ "Portmonitor", "v3_12_1.html#autotoc_md507", [
                [ "<tt>libYARP_dev</tt>", "v3_12_1.html#autotoc_md508", null ]
              ] ]
            ] ],
            [ "Fixes", "v3_12_1.html#autotoc_md509", [
              [ "Bindings", "v3_12_1.html#autotoc_md510", null ],
              [ "Executables", "v3_12_1.html#autotoc_md511", null ],
              [ "GUIs", "v3_12_1.html#autotoc_md512", [
                [ "yarpmotorgui", "v3_12_1.html#autotoc_md513", null ]
              ] ],
              [ "Devices", "v3_12_1.html#autotoc_md514", null ],
              [ "Library", "v3_12_1.html#autotoc_md515", [
                [ "<tt>libYARP_os</tt>", "v3_12_1.html#autotoc_md516", null ],
                [ "<tt>libYARP_robotinterface</tt>", "v3_12_1.html#autotoc_md517", null ]
              ] ]
            ] ],
            [ "Breaking Changes", "v3_12_1.html#autotoc_md518", [
              [ "GUIs", "v3_12_1.html#autotoc_md519", [
                [ "yarpmotorgui", "v3_12_1.html#autotoc_md520", null ]
              ] ],
              [ "Library", "v3_12_1.html#autotoc_md521", [
                [ "<tt>libYARP_dev</tt>", "v3_12_1.html#autotoc_md522", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_12_1.html#autotoc_md523", null ]
          ] ]
        ] ],
        [ "YARP 3.12.0 (2025-06-04)", "v3_12_0.html", [
          [ "YARP 3.12.0 Release Notes", "v3_12_0.html#autotoc_md488", [
            [ "New Features", "v3_12_0.html#autotoc_md489", [
              [ "Thrift", "v3_12_0.html#autotoc_md490", null ],
              [ "Library", "v3_12_0.html#autotoc_md491", [
                [ "<tt>libYARP_os</tt>", "v3_12_0.html#autotoc_md492", null ]
              ] ],
              [ "Devices", "v3_12_0.html#autotoc_md493", null ],
              [ "yarprobotinterface", "v3_12_0.html#autotoc_md494", null ],
              [ "yarpmotorgui", "v3_12_0.html#autotoc_md495", null ]
            ] ],
            [ "Breaking Changes", "v3_12_0.html#autotoc_md496", [
              [ "Devices", "v3_12_0.html#autotoc_md498", null ]
            ] ],
            [ "Other", "v3_12_0.html#autotoc_md499", null ],
            [ "Contributors", "v3_12_0.html#autotoc_md500", null ]
          ] ]
        ] ],
        [ "YARP 3.11.2 (2025-02-28)", "v3_11_2.html", [
          [ "YARP 3.11.2 Release Notes", "v3_11_2.html#autotoc_md483", [
            [ "Fixes", "v3_11_2.html#autotoc_md484", [
              [ "GUIs", "v3_11_2.html#autotoc_md485", [
                [ "<tt>YarpDataplayer</tt>", "v3_11_2.html#autotoc_md486", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_11_2.html#autotoc_md487", null ]
          ] ]
        ] ],
        [ "YARP 3.11.1 (2025-02-23)", "v3_11_1.html", [
          [ "YARP 3.11.1 Release Notes", "v3_11_1.html#autotoc_md479", [
            [ "Changes", "v3_11_1.html#autotoc_md480", [
              [ "Compiler features", "v3_11_1.html#autotoc_md481", null ]
            ] ],
            [ "Contributors", "v3_11_1.html#autotoc_md482", null ]
          ] ]
        ] ],
        [ "YARP 3.11.0 (2025-02-18)", "v3_11_0.html", [
          [ "YARP 3.11.0 Release Notes", "v3_11_0.html#autotoc_md460", [
            [ "Breaking Changes", "v3_11_0.html#autotoc_md461", [
              [ "Library", "v3_11_0.html#autotoc_md462", [
                [ "<tt>libYARP_dev</tt>", "v3_11_0.html#autotoc_md463", null ]
              ] ],
              [ "Tests", "v3_11_0.html#autotoc_md464", null ],
              [ "Compiler features", "v3_11_0.html#autotoc_md465", null ]
            ] ],
            [ "Fixes", "v3_11_0.html#autotoc_md466", null ],
            [ "New Features", "v3_11_0.html#autotoc_md467", [
              [ "devices", "v3_11_0.html#autotoc_md468", [
                [ "multiplenalogsensorremapper", "v3_11_0.html#autotoc_md469", null ]
              ] ],
              [ "GUIs", "v3_11_0.html#autotoc_md470", [
                [ "<tt>yarpopencvdisplay</tt>", "v3_11_0.html#autotoc_md471", null ],
                [ "<tt>yarpmanager</tt>", "v3_11_0.html#autotoc_md472", null ]
              ] ],
              [ "Libraries", "v3_11_0.html#autotoc_md473", [
                [ "<tt>libYARP_sig</tt>", "v3_11_0.html#autotoc_md474", null ],
                [ "<tt>libYARP_dev</tt>", "v3_11_0.html#autotoc_md475", null ],
                [ "<tt>devices</tt>", "v3_11_0.html#autotoc_md476", null ]
              ] ],
              [ "Other", "v3_11_0.html#autotoc_md477", null ]
            ] ],
            [ "Contributors", "v3_11_0.html#autotoc_md478", null ]
          ] ]
        ] ],
        [ "YARP 3.10.1 (2024-11-26)", "v3_10_1.html", [
          [ "YARP 3.10.1 Release Notes", "v3_10_1.html#autotoc_md456", [
            [ "Fixes", "v3_10_1.html#autotoc_md457", [
              [ "<tt>bindings</tt>", "v3_10_1.html#autotoc_md458", null ]
            ] ],
            [ "Contributors", "v3_10_1.html#autotoc_md459", null ]
          ] ]
        ] ],
        [ "YARP 3.10.0 (XXXX-XX-XX)", "v3_10_0.html", [
          [ "YARP 3.10.0 Release Notes", "v3_10_0.html#autotoc_md429", [
            [ "Major Behaviour Changes", "v3_10_0.html#autotoc_md430", null ],
            [ "Deprecations and removals", "v3_10_0.html#autotoc_md431", null ],
            [ "Fixes", "v3_10_0.html#autotoc_md432", null ],
            [ "New Features", "v3_10_0.html#autotoc_md433", [
              [ "Carriers", "v3_10_0.html#autotoc_md435", null ],
              [ "Devices", "v3_10_0.html#autotoc_md436", [
                [ "Docker", "v3_10_0.html#autotoc_md434", null ],
                [ "controlboardremapper", "v3_10_0.html#autotoc_md437", null ],
                [ "deviceBundler", "v3_10_0.html#autotoc_md438", null ],
                [ "llmDevice", "v3_10_0.html#autotoc_md439", null ],
                [ "Navigation2D", "v3_10_0.html#autotoc_md440", null ],
                [ "Rangefinder2DTransformer", "v3_10_0.html#autotoc_md441", null ],
                [ "Rangefinder2D_nwc_yarp, Rangefinder2D_nws_yarp", "v3_10_0.html#autotoc_md442", null ],
                [ "ffmpeg_grabber", "v3_10_0.html#autotoc_md443", null ],
                [ "ffmpeg_writer", "v3_10_0.html#autotoc_md444", null ],
                [ "portaudio", "v3_10_0.html#autotoc_md445", null ],
                [ "FakePythonSpeechTranscription", "v3_10_0.html#autotoc_md446", null ],
                [ "multipleanalogsensorsclient", "v3_10_0.html#autotoc_md447", null ]
              ] ],
              [ "GUIs", "v3_10_0.html#autotoc_md448", [
                [ "yarpopencvdisplay", "v3_10_0.html#autotoc_md449", null ]
              ] ],
              [ "Libraries", "v3_10_0.html#autotoc_md450", [
                [ "<tt>lib_yarp_dev</tt>", "v3_10_0.html#autotoc_md451", null ],
                [ "<tt>lib_yarp_sig</tt>", "v3_10_0.html#autotoc_md452", null ]
              ] ],
              [ "Bindings", "v3_10_0.html#autotoc_md453", [
                [ "Python", "v3_10_0.html#autotoc_md454", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_10_0.html#autotoc_md455", null ]
          ] ]
        ] ],
        [ "YARP 3.9.1 (2024-11-12)", "v3_9_1.html", [
          [ "YARP 3.9.1 Release Notes", "v3_9_1.html#autotoc_md1162", [
            [ "Fixes", "v3_9_1.html#autotoc_md1163", [
              [ "<tt>bindings</tt>", "v3_9_1.html#autotoc_md1164", null ],
              [ "Devices", "v3_9_1.html#autotoc_md1165", null ],
              [ "Libraries", "v3_9_1.html#autotoc_md1166", [
                [ "<tt>libYARP_os</tt>", "v3_9_1.html#autotoc_md1167", null ],
                [ "<tt>yarpidl_thrift</tt>", "v3_9_1.html#autotoc_md1168", null ]
              ] ],
              [ "GUIs", "v3_9_1.html#autotoc_md1169", [
                [ "<tt>yarpviz</tt>", "v3_9_1.html#autotoc_md1170", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_9_1.html#autotoc_md1171", null ]
          ] ]
        ] ],
        [ "YARP 3.9.0 (2023-11-21)", "v3_9_0.html", [
          [ "YARP 3.9.0 Release Notes", "v3_9_0.html#autotoc_md1143", [
            [ "Major Behaviour Changes", "v3_9_0.html#autotoc_md1144", null ],
            [ "Deprecations and removals", "v3_9_0.html#autotoc_md1145", null ],
            [ "Fixes", "v3_9_0.html#autotoc_md1146", null ],
            [ "New Features", "v3_9_0.html#autotoc_md1147", [
              [ "Docker", "v3_9_0.html#autotoc_md1148", null ],
              [ "GUIs", "v3_9_0.html#autotoc_md1149", [
                [ "yarpaudiocontrolgui", "v3_9_0.html#autotoc_md1150", null ],
                [ "yarpllmgui", "v3_9_0.html#autotoc_md1151", null ]
              ] ],
              [ "Libraries", "v3_9_0.html#autotoc_md1152", [
                [ "libYARP_sig", "v3_9_0.html#autotoc_md1153", null ],
                [ "libYARP_companion", "v3_9_0.html#autotoc_md1154", null ],
                [ "libYARP_dev", "v3_9_0.html#autotoc_md1155", null ]
              ] ],
              [ "Devices", "v3_9_0.html#autotoc_md1156", [
                [ "frameTransformStorage + frameTransformClient + frameTransformServer", "v3_9_0.html#autotoc_md1157", null ],
                [ "chatBot", "v3_9_0.html#autotoc_md1158", null ],
                [ "speechSynthesizer", "v3_9_0.html#autotoc_md1159", null ],
                [ "speechTranscription", "v3_9_0.html#autotoc_md1160", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_9_0.html#autotoc_md1161", null ]
          ] ]
        ] ],
        [ "YARP 3.8.1 (2023-06-05)", "v3_8_1.html", [
          [ "YARP 3.8.1 Release Notes", "v3_8_1.html#autotoc_md1134", [
            [ "Bug Fixes", "v3_8_1.html#autotoc_md1135", [
              [ "tools", "v3_8_1.html#autotoc_md1136", [
                [ "<tt>yarpmotorgui</tt>", "v3_8_1.html#autotoc_md1137", null ]
              ] ],
              [ "devices", "v3_8_1.html#autotoc_md1138", [
                [ "multipleanalogsensorsserver", "v3_8_1.html#autotoc_md1139", null ],
                [ "serialPort_nws_yarp serialPort_nwc_yarp", "v3_8_1.html#autotoc_md1140", null ],
                [ "opencv_grabber", "v3_8_1.html#autotoc_md1141", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_8_1.html#autotoc_md1142", null ]
          ] ]
        ] ],
        [ "YARP 3.8.0 (2023-03-02)", "v3_8_0.html", [
          [ "YARP 3.8.0 Release Notes", "v3_8_0.html#autotoc_md1093", [
            [ "Deprecation and Behaviour Changes", "v3_8_0.html#autotoc_md1094", [
              [ "<tt>lib_yarp_os</tt>", "v3_8_0.html#autotoc_md1095", null ],
              [ "<tt>Devices</tt>", "v3_8_0.html#autotoc_md1096", null ]
            ] ],
            [ "New Features", "v3_8_0.html#autotoc_md1097", [
              [ "Libraries", "v3_8_0.html#autotoc_md1098", [
                [ "<tt>lib_yarp_companion</tt>", "v3_8_0.html#autotoc_md1099", null ],
                [ "<tt>lib_yarp_os</tt>", "v3_8_0.html#autotoc_md1100", null ],
                [ "<tt>lib_yarp_dev</tt>", "v3_8_0.html#autotoc_md1101", null ],
                [ "<tt>bindings</tt>", "v3_8_0.html#autotoc_md1102", null ],
                [ "<tt>libYARP_dev_tests</tt>", "v3_8_0.html#autotoc_md1103", null ],
                [ "<tt>libYARP_robotinterface</tt>", "v3_8_0.html#autotoc_md1104", null ]
              ] ],
              [ "Devices", "v3_8_0.html#autotoc_md1105", [
                [ "<tt>fakeLaserWithMotor</tt>", "v3_8_0.html#autotoc_md1106", null ],
                [ "<tt>rangefinder2D_nwc_yarp</tt>", "v3_8_0.html#autotoc_md1107", null ],
                [ "<tt>frameTransformServer</tt> + <tt>frameTransformClient</tt>", "v3_8_0.html#autotoc_md1108", null ]
              ] ],
              [ "<tt>yarpidl_thrift</tt>", "v3_8_0.html#autotoc_md1109", null ],
              [ "Extern", "v3_8_0.html#autotoc_md1110", [
                [ "<tt>Catch</tt>", "v3_8_0.html#autotoc_md1111", null ],
                [ "<tt>sqlite3</tt>", "v3_8_0.html#autotoc_md1112", null ]
              ] ],
              [ "GUIs", "v3_8_0.html#autotoc_md1113", [
                [ "<tt>yarpview</tt>", "v3_8_0.html#autotoc_md1114", null ],
                [ "<tt>yarpmotorgui</tt>", "v3_8_0.html#autotoc_md1115", null ]
              ] ],
              [ "YCM", "v3_8_0.html#autotoc_md1116", null ],
              [ "Other", "v3_8_0.html#autotoc_md1117", null ],
              [ "Portmonitors", "v3_8_0.html#autotoc_md1118", [
                [ "<tt>image_rotation</tt>", "v3_8_0.html#autotoc_md1119", null ]
              ] ]
            ] ],
            [ "Bug Fixes", "v3_8_0.html#autotoc_md1120", [
              [ "bindings", "v3_8_0.html#autotoc_md1121", null ],
              [ "devices", "v3_8_0.html#autotoc_md1122", [
                [ "<tt>ffmpeg_grabber</tt>", "v3_8_0.html#autotoc_md1123", null ],
                [ "<tt>AudioRecorderWrapper</tt>", "v3_8_0.html#autotoc_md1124", null ],
                [ "<tt>AudioPlayerWrapper</tt>", "v3_8_0.html#autotoc_md1125", null ],
                [ "<tt>frameTransformClient</tt>", "v3_8_0.html#autotoc_md1126", null ],
                [ "<tt>controlBoard_nws_yarp</tt>", "v3_8_0.html#autotoc_md1127", null ],
                [ "<tt>multipleanalogsensorsremapper</tt>", "v3_8_0.html#autotoc_md1128", null ]
              ] ],
              [ "Tools", "v3_8_0.html#autotoc_md1129", [
                [ "<tt>yarprobotinterface</tt>", "v3_8_0.html#autotoc_md1130", null ],
                [ "Yarp companion", "v3_8_0.html#autotoc_md1131", null ]
              ] ],
              [ "Integration Tests", "v3_8_0.html#autotoc_md1132", null ]
            ] ],
            [ "Contributors", "v3_8_0.html#autotoc_md1133", null ]
          ] ]
        ] ],
        [ "YARP 3.7.2 (2022-06-30)", "v3_7_2.html", [
          [ "YARP 3.7.2 Release Notes", "v3_7_2.html#autotoc_md1085", [
            [ "Bug Fixes", "v3_7_2.html#autotoc_md1086", [
              [ "Documentation", "v3_7_2.html#autotoc_md1087", null ],
              [ "Libraries", "v3_7_2.html#autotoc_md1088", [
                [ "<tt>lib_yarp_os</tt>", "v3_7_2.html#autotoc_md1089", null ]
              ] ],
              [ "Devices", "v3_7_2.html#autotoc_md1090", [
                [ "<tt>controlBoard_nws_yarp</tt>", "v3_7_2.html#autotoc_md1091", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_7_2.html#autotoc_md1092", null ]
          ] ]
        ] ],
        [ "YARP 3.7.1 (2022-06-21)", "v3_7_1.html", [
          [ "YARP 3.7.1 Release Notes", "v3_7_1.html#autotoc_md1076", [
            [ "Bug Fixes", "v3_7_1.html#autotoc_md1077", [
              [ "CMake", "v3_7_1.html#autotoc_md1078", null ],
              [ "Devices", "v3_7_1.html#autotoc_md1079", null ],
              [ "Libraries", "v3_7_1.html#autotoc_md1080", [
                [ "<tt>lib_yarp_dev</tt>", "v3_7_1.html#autotoc_md1081", null ]
              ] ],
              [ "Tools", "v3_7_1.html#autotoc_md1082", [
                [ "<tt>yarpmotorgui</tt>", "v3_7_1.html#autotoc_md1083", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_7_1.html#autotoc_md1084", null ]
          ] ]
        ] ],
        [ "YARP 3.7.0 (2022-05-25)", "v3_7_0.html", [
          [ "YARP 3.7.0 Release Notes", "v3_7_0.html#autotoc_md1051", [
            [ "Deprecation and Behaviour Changes", "v3_7_0.html#autotoc_md1052", [
              [ "<tt>lib_yarp_os</tt>", "v3_7_0.html#autotoc_md1053", null ],
              [ "<tt>Devices</tt>", "v3_7_0.html#autotoc_md1054", null ]
            ] ],
            [ "New Features", "v3_7_0.html#autotoc_md1055", [
              [ "Libraries", "v3_7_0.html#autotoc_md1056", [
                [ "<tt>lib_yarp_os</tt>", "v3_7_0.html#autotoc_md1057", null ],
                [ "<tt>lib_yarp_dev</tt>", "v3_7_0.html#autotoc_md1060", null ],
                [ "<tt>lib_yarp_companion</tt>", "v3_7_0.html#autotoc_md1061", null ],
                [ "<tt>libYARP_robotinterface</tt>", "v3_7_0.html#autotoc_md1062", null ]
              ] ],
              [ "Devices", "v3_7_0.html#autotoc_md1063", [
                [ "<tt>audioToFileDevice</tt>", "v3_7_0.html#autotoc_md1064", null ]
              ] ],
              [ "Port Monitors", "v3_7_0.html#autotoc_md1065", null ],
              [ "Tools", "v3_7_0.html#autotoc_md1066", [
                [ "<tt>yarpidl_thrift</tt>", "v3_7_0.html#autotoc_md1067", null ]
              ] ],
              [ "GUIs", "v3_7_0.html#autotoc_md1068", [
                [ "<tt>yarpmotorgui</tt>", "v3_7_0.html#autotoc_md1069", null ]
              ] ]
            ] ],
            [ "Bug Fixes", "v3_7_0.html#autotoc_md1070", [
              [ "Catch2", "v3_7_0.html#autotoc_md1071", null ],
              [ "CMake", "v3_7_0.html#autotoc_md1072", null ],
              [ "GUIs", "v3_7_0.html#autotoc_md1073", [
                [ "<tt>yarpmotorgui</tt>", "v3_7_0.html#autotoc_md1074", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_7_0.html#autotoc_md1075", null ]
          ] ]
        ] ],
        [ "YARP 3.6.0 (2021-12-24)", "v3_6_0.html", [
          [ "YARP 3.6.0 Release Notes", "v3_6_0.html#autotoc_md994", [
            [ "Important Changes", "v3_6_0.html#autotoc_md995", [
              [ "Dependencies", "v3_6_0.html#autotoc_md996", null ]
            ] ],
            [ "Deprecation and Behaviour Changes", "v3_6_0.html#autotoc_md997", [
              [ "Devices", "v3_6_0.html#autotoc_md998", null ]
            ] ],
            [ "New Features", "v3_6_0.html#autotoc_md999", [
              [ "Libraries", "v3_6_0.html#autotoc_md1000", [
                [ "<tt>conf</tt>", "v3_6_0.html#autotoc_md1001", null ],
                [ "<tt>os</tt>", "v3_6_0.html#autotoc_md1002", null ],
                [ "<tt>sig</tt>", "v3_6_0.html#autotoc_md1008", null ],
                [ "<tt>dev</tt>", "v3_6_0.html#autotoc_md1009", null ]
              ] ],
              [ "Devices", "v3_6_0.html#autotoc_md1019", [
                [ "<tt>fakeLaser</tt>", "v3_6_0.html#autotoc_md1020", null ],
                [ "<tt>frameTransformServer</tt>", "v3_6_0.html#autotoc_md1021", null ],
                [ "<tt>frameTransformClient</tt>", "v3_6_0.html#autotoc_md1022", null ],
                [ "<tt>frameTransformStorage</tt>", "v3_6_0.html#autotoc_md1023", null ],
                [ "<tt>frameTransformContainer</tt>", "v3_6_0.html#autotoc_md1024", null ],
                [ "<tt>map2DStorage</tt>", "v3_6_0.html#autotoc_md1025", null ],
                [ "<tt>map2DServer</tt>", "v3_6_0.html#autotoc_md1026", null ],
                [ "<tt>remote_controlboard</tt>", "v3_6_0.html#autotoc_md1027", null ],
                [ "<tt>controlBoard_nws_yarp</tt>", "v3_6_0.html#autotoc_md1028", null ],
                [ "<tt>controlboardremapper</tt>", "v3_6_0.html#autotoc_md1029", null ],
                [ "<tt>fakeMotionControl</tt>", "v3_6_0.html#autotoc_md1030", null ],
                [ "<tt>portaudio</tt>", "v3_6_0.html#autotoc_md1031", null ],
                [ "<tt>portaudioPlayer</tt>", "v3_6_0.html#autotoc_md1032", null ],
                [ "<tt>portaudioRecorder</tt>", "v3_6_0.html#autotoc_md1033", null ]
              ] ],
              [ "Port Monitors", "v3_6_0.html#autotoc_md1034", null ],
              [ "Tools", "v3_6_0.html#autotoc_md1035", [
                [ "<tt>yarp</tt>", "v3_6_0.html#autotoc_md1036", null ],
                [ "<tt>yarprun</tt>", "v3_6_0.html#autotoc_md1037", null ]
              ] ],
              [ "<tt>robotinterface</tt>", "v3_6_0.html#autotoc_md1038", [
                [ "<tt>yarpidl_thrift</tt>", "v3_6_0.html#autotoc_md1039", null ]
              ] ],
              [ "GUIs", "v3_6_0.html#autotoc_md1040", [
                [ "<tt>yarpmotorgui</tt>", "v3_6_0.html#autotoc_md1041", null ],
                [ "<tt>yarplogger</tt>", "v3_6_0.html#autotoc_md1042", null ]
              ] ]
            ] ],
            [ "Bug Fixes", "v3_6_0.html#autotoc_md1043", [
              [ "Build System", "v3_6_0.html#autotoc_md1044", null ],
              [ "Libraries", "v3_6_0.html#autotoc_md1045", [
                [ "<tt>sig</tt>", "v3_6_0.html#autotoc_md1046", null ]
              ] ],
              [ "GUIs", "v3_6_0.html#autotoc_md1047", [
                [ "<tt>yarplogger</tt>", "v3_6_0.html#autotoc_md1048", null ]
              ] ],
              [ "Bindings", "v3_6_0.html#autotoc_md1049", null ]
            ] ],
            [ "Contributors", "v3_6_0.html#autotoc_md1050", null ]
          ] ]
        ] ],
        [ "YARP 3.5.1 (2021-11-10)", "v3_5_1.html", [
          [ "YARP 3.5.1 Release Notes", "v3_5_1.html#autotoc_md948", [
            [ "New Features", "v3_5_1.html#autotoc_md949", [
              [ "Libraries", "v3_5_1.html#autotoc_md950", [
                [ "<tt>math</tt>", "v3_5_1.html#autotoc_md951", null ]
              ] ],
              [ "Build System", "v3_5_1.html#autotoc_md952", null ],
              [ "Libraries", "v3_5_1.html#autotoc_md953", [
                [ "<tt>os</tt>", "v3_5_1.html#autotoc_md954", null ]
              ] ],
              [ "<tt>dev</tt>", "v3_5_1.html#autotoc_md958", null ],
              [ "<tt>robotinterface</tt>", "v3_5_1.html#autotoc_md959", null ],
              [ "<tt>run</tt>", "v3_5_1.html#autotoc_md960", null ],
              [ "Devices", "v3_5_1.html#autotoc_md961", [
                [ "<tt>audioFromFileDevice</tt>", "v3_5_1.html#autotoc_md962", null ],
                [ "<tt>controlBoard_nws_yarp</tt>", "v3_5_1.html#autotoc_md963", null ]
              ] ],
              [ "<tt>controlBoard_nws_ros</tt>", "v3_5_1.html#autotoc_md964", [
                [ "<tt>controlboardremapper</tt>", "v3_5_1.html#autotoc_md965", null ],
                [ "<tt>ffmpeg_grabber</tt>", "v3_5_1.html#autotoc_md966", null ],
                [ "<tt>ffmpeg_writer</tt>", "v3_5_1.html#autotoc_md967", null ]
              ] ],
              [ "<tt>frameGrabber_nws_ros</tt>", "v3_5_1.html#autotoc_md968", [
                [ "<tt>frameTransformClient</tt>", "v3_5_1.html#autotoc_md969", null ],
                [ "<tt>frameTransformServer</tt>", "v3_5_1.html#autotoc_md970", null ],
                [ "<tt>frameTransformGet_nwc_yarp</tt>", "v3_5_1.html#autotoc_md971", null ],
                [ "<tt>frameTransformSetMultiplexer</tt>", "v3_5_1.html#autotoc_md972", null ],
                [ "<tt>frameTransformStorage</tt>", "v3_5_1.html#autotoc_md973", null ],
                [ "<tt>frameTransformContainer</tt>", "v3_5_1.html#autotoc_md974", null ],
                [ "<tt>frameTransformSet_nwc_yarp</tt>", "v3_5_1.html#autotoc_md975", null ],
                [ "<tt>frameTransformSet_nws_yarp</tt>", "v3_5_1.html#autotoc_md976", null ],
                [ "<tt>frameTransformGet_nwc_yarp</tt>", "v3_5_1.html#autotoc_md977", null ],
                [ "<tt>frameTransformGet_nws_yarp</tt>", "v3_5_1.html#autotoc_md978", null ],
                [ "<tt>frameTransformSet_nwc_ros</tt>", "v3_5_1.html#autotoc_md979", null ],
                [ "<tt>frameTransformSet_nws_ros</tt>", "v3_5_1.html#autotoc_md980", null ],
                [ "<tt>frameTransformGet_nwc_ros</tt>", "v3_5_1.html#autotoc_md981", null ],
                [ "<tt>map2D_nws_yarp</tt>", "v3_5_1.html#autotoc_md982", null ],
                [ "<tt>opencv_grabber</tt>", "v3_5_1.html#autotoc_md983", null ],
                [ "<tt>rgbdSensor_nws_ros</tt>", "v3_5_1.html#autotoc_md984", null ],
                [ "<tt>transformClient</tt>", "v3_5_1.html#autotoc_md985", null ]
              ] ],
              [ "Port Monitors", "v3_5_1.html#autotoc_md986", [
                [ "<tt>image_compression_ffmpeg</tt>", "v3_5_1.html#autotoc_md987", null ]
              ] ],
              [ "GUIs", "v3_5_1.html#autotoc_md988", [
                [ "<tt>yarplogger</tt>", "v3_5_1.html#autotoc_md989", null ],
                [ "<tt>yarpmanager</tt>", "v3_5_1.html#autotoc_md990", null ]
              ] ],
              [ "Bindings", "v3_5_1.html#autotoc_md991", [
                [ "Python", "v3_5_1.html#autotoc_md992", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_5_1.html#autotoc_md993", null ]
          ] ]
        ] ],
        [ "YARP 3.5.0 (2021-07-15)", "v3_5_0.html", [
          [ "YARP 3.5.0 Release Notes", "v3_5_0.html#autotoc_md846", [
            [ "Important Changes", "v3_5_0.html#autotoc_md847", [
              [ "Dependencies", "v3_5_0.html#autotoc_md848", null ],
              [ "Libraries", "v3_5_0.html#autotoc_md849", [
                [ "<tt>sig</tt>", "v3_5_0.html#autotoc_md850", null ]
              ] ],
              [ "Devices", "v3_5_0.html#autotoc_md852", null ]
            ] ],
            [ "Deprecation and Behaviour Changes", "v3_5_0.html#autotoc_md853", [
              [ "Libraries", "v3_5_0.html#autotoc_md854", [
                [ "<tt>conf</tt>", "v3_5_0.html#autotoc_md855", null ],
                [ "<tt>os</tt>", "v3_5_0.html#autotoc_md856", null ],
                [ "<tt>sig</tt>", "v3_5_0.html#autotoc_md868", null ],
                [ "<tt>dev</tt>", "v3_5_0.html#autotoc_md870", null ],
                [ "<tt>robotinterface</tt>", "v3_5_0.html#autotoc_md873", null ]
              ] ],
              [ "Port Monitors", "v3_5_0.html#autotoc_md874", null ],
              [ "Devices", "v3_5_0.html#autotoc_md875", null ]
            ] ],
            [ "New Features", "v3_5_0.html#autotoc_md876", [
              [ "Libraries", "v3_5_0.html#autotoc_md877", [
                [ "<tt>conf</tt>", "v3_5_0.html#autotoc_md878", null ],
                [ "<tt>os</tt>", "v3_5_0.html#autotoc_md879", null ],
                [ "<tt>Bottle</tt>", "v3_5_0.html#autotoc_md880", null ],
                [ "<tt>sig</tt>", "v3_5_0.html#autotoc_md890", null ],
                [ "<tt>dev</tt>", "v3_5_0.html#autotoc_md896", null ],
                [ "<tt>robotinterface</tt>", "v3_5_0.html#autotoc_md905", null ]
              ] ],
              [ "Carriers", "v3_5_0.html#autotoc_md907", null ],
              [ "Port Monitors", "v3_5_0.html#autotoc_md908", null ],
              [ "Devices", "v3_5_0.html#autotoc_md909", [
                [ "<tt>AudioPlayerWrapper</tt>", "v3_5_0.html#autotoc_md910", null ],
                [ "<tt>AudioRecorderWrapper</tt>", "v3_5_0.html#autotoc_md911", null ],
                [ "<tt>fakeFrameGrabber</tt>", "v3_5_0.html#autotoc_md912", null ],
                [ "<tt>fakeLaser</tt>", "v3_5_0.html#autotoc_md913", null ],
                [ "<tt>fakeMicrophone</tt>", "v3_5_0.html#autotoc_md914", null ],
                [ "<tt>fakeNavigation</tt>", "v3_5_0.html#autotoc_md915", null ],
                [ "<tt>frameTransformServer</tt>", "v3_5_0.html#autotoc_md916", null ],
                [ "<tt>map2DServer</tt>", "v3_5_0.html#autotoc_md917", null ],
                [ "<tt>navigation2DClient</tt>", "v3_5_0.html#autotoc_md918", null ]
              ] ],
              [ "Tools", "v3_5_0.html#autotoc_md919", [
                [ "<tt>yarp</tt>", "v3_5_0.html#autotoc_md920", null ],
                [ "<tt>yarpdatadumper</tt>", "v3_5_0.html#autotoc_md921", null ],
                [ "<tt>yarprobotinterface</tt>", "v3_5_0.html#autotoc_md922", null ],
                [ "<tt>yarpidl_thrift</tt>", "v3_5_0.html#autotoc_md923", null ]
              ] ],
              [ "GUIs", "v3_5_0.html#autotoc_md924", [
                [ "<tt>yarpview</tt>", "v3_5_0.html#autotoc_md925", null ],
                [ "yarpdataplayer", "v3_5_0.html#autotoc_md926", null ]
              ] ],
              [ "Bindings", "v3_5_0.html#autotoc_md927", null ]
            ] ],
            [ "New Experimental Features", "v3_5_0.html#autotoc_md928", [
              [ "Carriers", "v3_5_0.html#autotoc_md929", null ],
              [ "Devices", "v3_5_0.html#autotoc_md930", null ],
              [ "Bindings", "v3_5_0.html#autotoc_md931", [
                [ "Python", "v3_5_0.html#autotoc_md932", null ]
              ] ]
            ] ],
            [ "Bug Fixes", "v3_5_0.html#autotoc_md933", [
              [ "Libraries", "v3_5_0.html#autotoc_md934", [
                [ "<tt>sig</tt>", "v3_5_0.html#autotoc_md935", null ]
              ] ]
            ] ],
            [ "Carriers", "v3_5_0.html#autotoc_md938", [
              [ "<tt>portmonitor</tt>", "v3_5_0.html#autotoc_md939", null ],
              [ "Devices", "v3_5_0.html#autotoc_md940", [
                [ "<tt>grabberDual</tt>", "v3_5_0.html#autotoc_md941", null ]
              ] ],
              [ "Devices", "v3_5_0.html#autotoc_md942", [
                [ "<tt>RGBDSensorClient</tt>", "v3_5_0.html#autotoc_md943", null ],
                [ "<tt>map2DServer</tt>", "v3_5_0.html#autotoc_md944", null ]
              ] ],
              [ "GUIs", "v3_5_0.html#autotoc_md945", [
                [ "yarpdataplayer", "v3_5_0.html#autotoc_md946", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_5_0.html#autotoc_md947", null ]
          ] ]
        ] ],
        [ "YARP 3.4.6 (2021-07-02)", "v3_4_6.html", [
          [ "YARP 3.4.6 Release Notes", "v3_4_6.html#autotoc_md831", [
            [ "Bug Fixes", "v3_4_6.html#autotoc_md832", null ],
            [ "Build System", "v3_4_6.html#autotoc_md833", null ],
            [ "Libraries", "v3_4_6.html#autotoc_md834", [
              [ "<tt>sig</tt>", "v3_4_6.html#autotoc_md835", [
                [ "<tt>Image</tt>", "v3_4_6.html#autotoc_md836", null ]
              ] ],
              [ "<tt>dev</tt>", "v3_4_6.html#autotoc_md837", [
                [ "<tt>DeviceResponder</tt>", "v3_4_6.html#autotoc_md838", null ]
              ] ]
            ] ],
            [ "GUIs", "v3_4_6.html#autotoc_md839", [
              [ "<tt>yarpview</tt>", "v3_4_6.html#autotoc_md840", null ]
            ] ],
            [ "Devices", "v3_4_6.html#autotoc_md841", [
              [ "<tt>localization2DClient</tt>", "v3_4_6.html#autotoc_md842", null ],
              [ "<tt>navigation2DClient</tt>", "v3_4_6.html#autotoc_md843", null ],
              [ "<tt>localization2DServer</tt>", "v3_4_6.html#autotoc_md844", null ]
            ] ],
            [ "Contributors", "v3_4_6.html#autotoc_md845", null ]
          ] ]
        ] ],
        [ "YARP 3.4.5 (2021-05-24)", "v3_4_5.html", [
          [ "YARP 3.4.5 Release Notes", "v3_4_5.html#autotoc_md823", [
            [ "Bug Fixes", "v3_4_5.html#autotoc_md824", [
              [ "Libraries", "v3_4_5.html#autotoc_md825", [
                [ "<tt>sig</tt>", "v3_4_5.html#autotoc_md826", null ]
              ] ],
              [ "Devices", "v3_4_5.html#autotoc_md828", [
                [ "<tt>BatteryWrapper</tt>", "v3_4_5.html#autotoc_md829", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_4_5.html#autotoc_md830", null ]
          ] ]
        ] ],
        [ "YARP 3.4.4 (2021-05-19)", "v3_4_4.html", [
          [ "YARP 3.4.4 Release Notes", "v3_4_4.html#autotoc_md812", [
            [ "Bug Fixes", "v3_4_4.html#autotoc_md813", [
              [ "Build System", "v3_4_4.html#autotoc_md814", null ],
              [ "Libraries", "v3_4_4.html#autotoc_md815", null ],
              [ "<tt>conf</tt>", "v3_4_4.html#autotoc_md816", [
                [ "<tt>os</tt>", "v3_4_4.html#autotoc_md817", null ]
              ] ],
              [ "Tools", "v3_4_4.html#autotoc_md818", [
                [ "<tt>yarplogger</tt>", "v3_4_4.html#autotoc_md819", null ]
              ] ],
              [ "Bindings", "v3_4_4.html#autotoc_md820", [
                [ "Python", "v3_4_4.html#autotoc_md821", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_4_4.html#autotoc_md822", null ]
          ] ]
        ] ],
        [ "YARP 3.4.3 (2021-02-23)", "v3_4_3.html", [
          [ "YARP 3.4.3 Release Notes", "v3_4_3.html#autotoc_md801", [
            [ "Bug Fixes", "v3_4_3.html#autotoc_md802", [
              [ "Libraries", "v3_4_3.html#autotoc_md803", [
                [ "<tt>robotinterface</tt>", "v3_4_3.html#autotoc_md804", null ]
              ] ],
              [ "Devices", "v3_4_3.html#autotoc_md805", [
                [ "<tt>controlboardwrapper2</tt>", "v3_4_3.html#autotoc_md806", null ],
                [ "<tt>fakeFrameGrabber</tt>", "v3_4_3.html#autotoc_md807", null ],
                [ "<tt>virtualAnalogWrapper</tt>", "v3_4_3.html#autotoc_md808", null ]
              ] ],
              [ "GUI", "v3_4_3.html#autotoc_md809", [
                [ "yarpmotorgui", "v3_4_3.html#autotoc_md810", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_4_3.html#autotoc_md811", null ]
          ] ]
        ] ],
        [ "YARP 3.4.2 (2021-01-19)", "v3_4_2.html", [
          [ "YARP 3.4.2 Release Notes", "v3_4_2.html#autotoc_md780", [
            [ "Bug Fixes", "v3_4_2.html#autotoc_md781", [
              [ "Build System", "v3_4_2.html#autotoc_md782", null ],
              [ "Libraries", "v3_4_2.html#autotoc_md783", [
                [ "<tt>os</tt>", "v3_4_2.html#autotoc_md784", null ],
                [ "<tt>NameSpace</tt>", "v3_4_2.html#autotoc_md786", null ],
                [ "<tt>sig</tt>", "v3_4_2.html#autotoc_md787", null ]
              ] ],
              [ "Devices", "v3_4_2.html#autotoc_md790", [
                [ "<tt>controlboardwrapper2</tt>", "v3_4_2.html#autotoc_md791", null ],
                [ "<tt>ffmpeg</tt>", "v3_4_2.html#autotoc_md792", null ],
                [ "<tt>realsense2</tt>", "v3_4_2.html#autotoc_md793", null ]
              ] ],
              [ "Tools", "v3_4_2.html#autotoc_md794", [
                [ "<tt>yarpmotorgui</tt>", "v3_4_2.html#autotoc_md795", null ],
                [ "<tt>yarpmobilebasegui</tt>", "v3_4_2.html#autotoc_md796", null ]
              ] ],
              [ "GUIs", "v3_4_2.html#autotoc_md797", [
                [ "<tt>yarpviz</tt>", "v3_4_2.html#autotoc_md798", null ],
                [ "<tt>yarpbatterygui</tt>", "v3_4_2.html#autotoc_md799", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_4_2.html#autotoc_md800", null ]
          ] ]
        ] ],
        [ "YARP 3.4.1 (2020-09-28)", "v3_4_1.html", [
          [ "YARP 3.4.1 Release Notes", "v3_4_1.html#autotoc_md762", [
            [ "Bug Fixes", "v3_4_1.html#autotoc_md763", [
              [ "Build System", "v3_4_1.html#autotoc_md764", null ],
              [ "Libraries", "v3_4_1.html#autotoc_md765", [
                [ "<tt>os</tt>", "v3_4_1.html#autotoc_md766", null ],
                [ "<tt>sig</tt>", "v3_4_1.html#autotoc_md768", null ]
              ] ],
              [ "Devices", "v3_4_1.html#autotoc_md770", [
                [ "<tt>FakeFrameGrabber</tt>", "v3_4_1.html#autotoc_md771", null ],
                [ "<tt>multipleanalogsensorsserver</tt>", "v3_4_1.html#autotoc_md772", null ],
                [ "<tt>realsense2Tracking</tt>", "v3_4_1.html#autotoc_md773", null ],
                [ "<tt>ovrheadset</tt>", "v3_4_1.html#autotoc_md774", null ]
              ] ],
              [ "Tools", "v3_4_1.html#autotoc_md775", [
                [ "<tt>yarpdatadumper</tt>", "v3_4_1.html#autotoc_md776", null ],
                [ "<tt>yarpmanager</tt>", "v3_4_1.html#autotoc_md777", null ],
                [ "<tt>yarprobotinterface</tt>", "v3_4_1.html#autotoc_md778", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_4_1.html#autotoc_md779", null ]
          ] ]
        ] ],
        [ "YARP 3.4.0 (2020-07-31)", "v3_4_0.html", [
          [ "YARP 3.4.0 Release Notes", "v3_4_0.html#autotoc_md687", [
            [ "Important Changes", "v3_4_0.html#autotoc_md688", null ],
            [ "Deprecation and Behaviour Changes", "v3_4_0.html#autotoc_md689", [
              [ "Build System", "v3_4_0.html#autotoc_md690", [
                [ "os", "v3_4_0.html#autotoc_md692", null ],
                [ "dev", "v3_4_0.html#autotoc_md699", null ]
              ] ],
              [ "Devices", "v3_4_0.html#autotoc_md700", null ],
              [ "Tools", "v3_4_0.html#autotoc_md701", null ]
            ] ],
            [ "New Features", "v3_4_0.html#autotoc_md703", [
              [ "Build System", "v3_4_0.html#autotoc_md704", null ],
              [ "Libraries", "v3_4_0.html#autotoc_md707", [
                [ "conf", "v3_4_0.html#autotoc_md708", null ],
                [ "os", "v3_4_0.html#autotoc_md709", null ],
                [ "sig", "v3_4_0.html#autotoc_md717", null ],
                [ "math", "v3_4_0.html#autotoc_md720", null ],
                [ "dev", "v3_4_0.html#autotoc_md721", null ],
                [ "logger", "v3_4_0.html#autotoc_md722", null ]
              ] ],
              [ "Carriers", "v3_4_0.html#autotoc_md723", null ],
              [ "Devices", "v3_4_0.html#autotoc_md724", null ],
              [ "Tools", "v3_4_0.html#autotoc_md739", null ],
              [ "GUIs", "v3_4_0.html#autotoc_md742", null ],
              [ "Bindings", "v3_4_0.html#autotoc_md748", null ]
            ] ],
            [ "New Experimental Features", "v3_4_0.html#autotoc_md749", [
              [ "Libraries", "v3_4_0.html#autotoc_md750", [
                [ "os", "v3_4_0.html#autotoc_md751", null ],
                [ "robotinterface", "v3_4_0.html#autotoc_md752", null ]
              ] ],
              [ "Carriers", "v3_4_0.html#autotoc_md753", null ],
              [ "Devices", "v3_4_0.html#autotoc_md754", null ]
            ] ],
            [ "Bug Fixes", "v3_4_0.html#autotoc_md755", [
              [ "Libraries", "v3_4_0.html#autotoc_md756", [
                [ "os", "v3_4_0.html#autotoc_md757", null ],
                [ "sig", "v3_4_0.html#autotoc_md759", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_4_0.html#autotoc_md761", null ]
          ] ]
        ] ],
        [ "YARP 3.3.3 (2020-07-20)", "v3_3_3.html", [
          [ "YARP 3.3.3 Release Notes", "v3_3_3.html#autotoc_md668", [
            [ "Bug Fixes", "v3_3_3.html#autotoc_md669", [
              [ "Build System", "v3_3_3.html#autotoc_md670", null ],
              [ "Libraries", "v3_3_3.html#autotoc_md671", [
                [ "os", "v3_3_3.html#autotoc_md672", null ],
                [ "dev", "v3_3_3.html#autotoc_md676", null ]
              ] ],
              [ "Devices", "v3_3_3.html#autotoc_md677", null ],
              [ "GUIs", "v3_3_3.html#autotoc_md684", null ]
            ] ],
            [ "Contributors", "v3_3_3.html#autotoc_md686", null ]
          ] ]
        ] ],
        [ "YARP 3.3.2 (2020-02-19)", "v3_3_2.html", [
          [ "YARP 3.3.2 Release Notes", "v3_3_2.html#autotoc_md661", [
            [ "Contributors", "v3_3_2.html#autotoc_md667", null ]
          ] ]
        ] ],
        [ "YARP 3.3.1 (2020-01-17)", "v3_3_1.html", [
          [ "YARP 3.3.1 Release Notes", "v3_3_1.html#autotoc_md648", [
            [ "Important Changes", "v3_3_1.html#autotoc_md649", [
              [ "Dependencies", "v3_3_1.html#autotoc_md650", null ]
            ] ],
            [ "Bug Fixes", "v3_3_1.html#autotoc_md651", [
              [ "Libraries", "v3_3_1.html#autotoc_md652", [
                [ "YARP_dev", "v3_3_1.html#autotoc_md653", null ]
              ] ],
              [ "Devices", "v3_3_1.html#autotoc_md654", [
                [ "grabberDual", "v3_3_1.html#autotoc_md655", null ]
              ] ],
              [ "Tools", "v3_3_1.html#autotoc_md656", [
                [ "yarpdataplayer", "v3_3_1.html#autotoc_md657", null ]
              ] ],
              [ "Bindings", "v3_3_1.html#autotoc_md658", [
                [ "Perl", "v3_3_1.html#autotoc_md659", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_3_1.html#autotoc_md660", null ]
          ] ]
        ] ],
        [ "YARP 3.3.0 (2019-12-05)", "v3_3_0.html", [
          [ "YARP 3.3.0 Release Notes", "v3_3_0.html#autotoc_md623", [
            [ "Important Changes", "v3_3_0.html#autotoc_md624", [
              [ "Dependencies", "v3_3_0.html#autotoc_md625", null ],
              [ "Build System", "v3_3_0.html#autotoc_md626", null ],
              [ "Libraries", "v3_3_0.html#autotoc_md627", [
                [ "YARP_os", "v3_3_0.html#autotoc_md628", null ],
                [ "YARP_dev", "v3_3_0.html#autotoc_md629", null ]
              ] ]
            ] ],
            [ "New Features", "v3_3_0.html#autotoc_md630", [
              [ "Build System", "v3_3_0.html#autotoc_md631", null ],
              [ "Libraries", "v3_3_0.html#autotoc_md632", [
                [ "YARP_conf", "v3_3_0.html#autotoc_md633", null ],
                [ "YARP_os", "v3_3_0.html#autotoc_md634", null ],
                [ "YARP_dev", "v3_3_0.html#autotoc_md635", null ],
                [ "YARP_run", "v3_3_0.html#autotoc_md636", null ]
              ] ],
              [ "Tools", "v3_3_0.html#autotoc_md637", null ],
              [ "GUIs", "v3_3_0.html#autotoc_md640", null ],
              [ "devices", "v3_3_0.html#autotoc_md642", [
                [ "multipleanalogsensorsclient", "v3_3_0.html#autotoc_md643", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_3_0.html#autotoc_md647", null ]
          ] ]
        ] ],
        [ "YARP 3.2.2 (2019-11-29)", "v3_2_2.html", [
          [ "YARP 3.2.2 Release Notes", "v3_2_2.html#autotoc_md614", [
            [ "Bug Fixes", "v3_2_2.html#autotoc_md615", [
              [ "Build System", "v3_2_2.html#autotoc_md616", null ],
              [ "Devices", "v3_2_2.html#autotoc_md617", null ],
              [ "Tools", "v3_2_2.html#autotoc_md620", null ]
            ] ],
            [ "Contributors", "v3_2_2.html#autotoc_md622", null ]
          ] ]
        ] ],
        [ "YARP 3.2.1 (2019-09-25)", "v3_2_1.html", [
          [ "YARP 3.2.1 Release Notes", "v3_2_1.html#autotoc_md601", [
            [ "Bug Fixes", "v3_2_1.html#autotoc_md602", [
              [ "Carriers", "v3_2_1.html#autotoc_md603", null ],
              [ "Devices", "v3_2_1.html#autotoc_md605", null ],
              [ "Tools", "v3_2_1.html#autotoc_md607", null ],
              [ "GUIs", "v3_2_1.html#autotoc_md610", null ]
            ] ],
            [ "Contributors", "v3_2_1.html#autotoc_md613", null ]
          ] ]
        ] ],
        [ "YARP 3.2.0 (2019-06-27)", "v3_2_0.html", [
          [ "YARP 3.2.0 Release Notes", "v3_2_0.html#autotoc_md591", [
            [ "Important Changes", "v3_2_0.html#autotoc_md592", [
              [ "Dependencies", "v3_2_0.html#autotoc_md593", null ],
              [ "Bindings", "v3_2_0.html#autotoc_md594", null ],
              [ "Devices", "v3_2_0.html#autotoc_md595", null ]
            ] ],
            [ "New Features", "v3_2_0.html#autotoc_md596", [
              [ "Build System", "v3_2_0.html#autotoc_md597", null ],
              [ "Libraries", "v3_2_0.html#autotoc_md598", [
                [ "YARP_conf", "v3_2_0.html#autotoc_md599", null ],
                [ "YARP_OS", "v3_2_0.html#autotoc_md600", null ]
              ] ]
            ] ]
          ] ]
        ] ],
        [ "YARP 3.1.2 (2019-06-03)", "v3_1_2.html", [
          [ "YARP 3.1.2 Release Notes", "v3_1_2.html#autotoc_md583", [
            [ "Bug Fixes", "v3_1_2.html#autotoc_md584", [
              [ "CMake", "v3_1_2.html#autotoc_md585", null ],
              [ "Libraries", "v3_1_2.html#autotoc_md586", [
                [ "<tt>YARP_dev</tt>", "v3_1_2.html#autotoc_md587", null ]
              ] ],
              [ "Devices", "v3_1_2.html#autotoc_md588", [
                [ "<tt>realsense2</tt>", "v3_1_2.html#autotoc_md589", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_1_2.html#autotoc_md590", null ]
          ] ]
        ] ],
        [ "YARP 3.1.1 (2019-04-18)", "v3_1_1.html", [
          [ "YARP 3.1.1 Release Notes", "v3_1_1.html#autotoc_md561", [
            [ "New Features", "v3_1_1.html#autotoc_md562", [
              [ "Build System", "v3_1_1.html#autotoc_md563", null ]
            ] ],
            [ "Bug Fixes", "v3_1_1.html#autotoc_md564", [
              [ "CMake Modules", "v3_1_1.html#autotoc_md565", [
                [ "<tt>YarpInstallationHelpers</tt>", "v3_1_1.html#autotoc_md566", null ]
              ] ],
              [ "Libraries", "v3_1_1.html#autotoc_md567", [
                [ "<tt>YARP_OS</tt>", "v3_1_1.html#autotoc_md568", null ],
                [ "<tt>YARP_dev</tt>", "v3_1_1.html#autotoc_md569", null ],
                [ "<tt>YARP_companion</tt>", "v3_1_1.html#autotoc_md570", null ],
                [ "<tt>YARP_sig</tt>", "v3_1_1.html#autotoc_md571", null ]
              ] ],
              [ "Tools", "v3_1_1.html#autotoc_md572", [
                [ "yarpidl_thrift", "v3_1_1.html#autotoc_md573", null ]
              ] ],
              [ "Bindings", "v3_1_1.html#autotoc_md574", null ],
              [ "GUIs", "v3_1_1.html#autotoc_md575", [
                [ "<tt>yarpdataplayer</tt>", "v3_1_1.html#autotoc_md576", null ]
              ] ],
              [ "Devices", "v3_1_1.html#autotoc_md577", [
                [ "<tt>RemoteControlBoard</tt>", "v3_1_1.html#autotoc_md578", null ],
                [ "<tt>realsense2</tt>", "v3_1_1.html#autotoc_md579", null ],
                [ "<tt>ffmpeg</tt>", "v3_1_1.html#autotoc_md580", null ],
                [ "<tt>imuBosch_BNO055</tt>", "v3_1_1.html#autotoc_md581", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_1_1.html#autotoc_md582", null ]
          ] ]
        ] ],
        [ "YARP 3.1.0 (2018-07-31)", "v3_1_0.html", [
          [ "YARP 3.1.0 Release Notes", "v3_1_0.html#autotoc_md546", [
            [ "New Features", "v3_1_0.html#autotoc_md547", [
              [ "Libraries", "v3_1_0.html#autotoc_md548", [
                [ "YARP_OS", "v3_1_0.html#autotoc_md549", null ],
                [ "YARP_DEV", "v3_1_0.html#autotoc_md550", null ],
                [ "YARP_sig", "v3_1_0.html#autotoc_md551", null ]
              ] ],
              [ "Devices", "v3_1_0.html#autotoc_md552", [
                [ "imuBosch_BNO055", "v3_1_0.html#autotoc_md553", null ],
                [ "yarp_test_grabber", "v3_1_0.html#autotoc_md554", null ]
              ] ],
              [ "Tools", "v3_1_0.html#autotoc_md555", [
                [ "yarp", "v3_1_0.html#autotoc_md556", null ]
              ] ],
              [ "Bindings", "v3_1_0.html#autotoc_md557", [
                [ "IInteractionMode interface bindings", "v3_1_0.html#autotoc_md558", null ],
                [ "Multiple Analog Sensors interfaces bindings", "v3_1_0.html#autotoc_md559", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_1_0.html#autotoc_md560", null ]
          ] ]
        ] ],
        [ "YARP 3.0.1 (2018-07-25)", "v3_0_1.html", [
          [ "YARP 3.0.1 Release Notes", "v3_0_1.html#autotoc_md401", [
            [ "Important Changes", "v3_0_1.html#autotoc_md402", null ],
            [ "New Features", "v3_0_1.html#autotoc_md404", [
              [ "Libraries", "v3_0_1.html#autotoc_md405", [
                [ "YARP_rosmsg", "v3_0_1.html#autotoc_md406", null ]
              ] ],
              [ "Tools", "v3_0_1.html#autotoc_md407", [
                [ "<tt>yarprobotinterface</tt>", "v3_0_1.html#autotoc_md408", null ]
              ] ]
            ] ],
            [ "Bug Fixes", "v3_0_1.html#autotoc_md409", [
              [ "Build System", "v3_0_1.html#autotoc_md410", null ],
              [ "Libraries", "v3_0_1.html#autotoc_md411", [
                [ "YARP_OS", "v3_0_1.html#autotoc_md412", null ],
                [ "YARP_dev", "v3_0_1.html#autotoc_md413", null ],
                [ "YARP_math", "v3_0_1.html#autotoc_md414", null ],
                [ "YARP_pcl", "v3_0_1.html#autotoc_md415", null ],
                [ "YARP_sig", "v3_0_1.html#autotoc_md416", null ],
                [ "YARP_rosmsg", "v3_0_1.html#autotoc_md417", null ]
              ] ],
              [ "Tools", "v3_0_1.html#autotoc_md418", [
                [ "yarpidl_rosmsg", "v3_0_1.html#autotoc_md419", null ]
              ] ],
              [ "GUIs", "v3_0_1.html#autotoc_md420", [
                [ "yarpscope", "v3_0_1.html#autotoc_md421", null ]
              ] ],
              [ "Devices", "v3_0_1.html#autotoc_md422", [
                [ "rplidar2", "v3_0_1.html#autotoc_md423", null ],
                [ "realsense2", "v3_0_1.html#autotoc_md424", null ],
                [ "multipleanalogsensorsremapper", "v3_0_1.html#autotoc_md425", null ],
                [ "batteryClient", "v3_0_1.html#autotoc_md426", null ],
                [ "batteryWrapper", "v3_0_1.html#autotoc_md427", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_0_1.html#autotoc_md428", null ]
          ] ]
        ] ],
        [ "YARP 3.0.0 (2018-06-11)", "v3_0_0.html", [
          [ "YARP 3.0.0 Release Notes", "v3_0_0.html#autotoc_md365", [
            [ "Important Changes", "v3_0_0.html#autotoc_md366", [
              [ "Build System", "v3_0_0.html#autotoc_md367", null ],
              [ "Libraries", "v3_0_0.html#autotoc_md368", [
                [ "<tt>YARP_conf</tt>", "v3_0_0.html#autotoc_md369", null ],
                [ "<tt>YARP_OS</tt>", "v3_0_0.html#autotoc_md370", null ],
                [ "<tt>YARP_dev</tt>", "v3_0_0.html#autotoc_md371", null ],
                [ "<tt>YARP_sig</tt>", "v3_0_0.html#autotoc_md372", null ],
                [ "<tt>YARP_manager</tt>", "v3_0_0.html#autotoc_md373", null ],
                [ "<tt>libyarpcxx</tt>", "v3_0_0.html#autotoc_md374", null ],
                [ "<tt>YARP_math</tt>", "v3_0_0.html#autotoc_md375", null ],
                [ "<tt>YARP_companion</tt>", "v3_0_0.html#autotoc_md376", null ]
              ] ],
              [ "Tools", "v3_0_0.html#autotoc_md377", [
                [ "<tt>yarpidl_thrift</tt>", "v3_0_0.html#autotoc_md378", null ]
              ] ],
              [ "Devices", "v3_0_0.html#autotoc_md379", null ]
            ] ],
            [ "New Features", "v3_0_0.html#autotoc_md380", [
              [ "Build System", "v3_0_0.html#autotoc_md381", null ],
              [ "CMake Modules", "v3_0_0.html#autotoc_md382", [
                [ "<tt>YarpPlugin</tt>", "v3_0_0.html#autotoc_md383", null ]
              ] ],
              [ "Libraries", "v3_0_0.html#autotoc_md384", [
                [ "YARP_OS", "v3_0_0.html#autotoc_md385", null ],
                [ "YARP_sig", "v3_0_0.html#autotoc_md386", null ]
              ] ],
              [ "Carriers", "v3_0_0.html#autotoc_md387", null ],
              [ "Tools", "v3_0_0.html#autotoc_md388", [
                [ "<tt>yarpidl_thrift</tt>", "v3_0_0.html#autotoc_md389", null ],
                [ "<tt>yarpdatadumper</tt>", "v3_0_0.html#autotoc_md390", null ],
                [ "<tt>yarpidl_rosmsg</tt>", "v3_0_0.html#autotoc_md391", null ]
              ] ],
              [ "Devices", "v3_0_0.html#autotoc_md392", [
                [ "<tt>ControlBoardWrapper</tt>", "v3_0_0.html#autotoc_md393", null ]
              ] ],
              [ "Bindings", "v3_0_0.html#autotoc_md394", [
                [ "IMotorEncoders interface bindings", "v3_0_0.html#autotoc_md395", null ]
              ] ]
            ] ],
            [ "Bug Fixes", "v3_0_0.html#autotoc_md396", [
              [ "Libraries", "v3_0_0.html#autotoc_md397", [
                [ "<tt>YARP_OS</tt>", "v3_0_0.html#autotoc_md398", null ],
                [ "<tt>GUIs</tt>", "v3_0_0.html#autotoc_md399", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_0_0.html#autotoc_md400", null ]
          ] ]
        ] ],
        [ "YARP 2.3.72.1 (2018-06-11)", "v2_3_72_1.html", [
          [ "YARP 2.3.72.1 Release Notes", "v2_3_72_1.html#autotoc_md343", [
            [ "Bug Fixes", "v2_3_72_1.html#autotoc_md344", [
              [ "Build System", "v2_3_72_1.html#autotoc_md345", null ],
              [ "CMake Modules", "v2_3_72_1.html#autotoc_md346", null ],
              [ "Libraries", "v2_3_72_1.html#autotoc_md347", [
                [ "<tt>YARP_sig</tt>", "v2_3_72_1.html#autotoc_md348", null ],
                [ "<tt>YARP_dev</tt>", "v2_3_72_1.html#autotoc_md349", null ],
                [ "<tt>YARP_serversql</tt>", "v2_3_72_1.html#autotoc_md350", null ],
                [ "<tt>YARP_OS</tt>", "v2_3_72_1.html#autotoc_md351", null ]
              ] ],
              [ "GUIs", "v2_3_72_1.html#autotoc_md352", [
                [ "yarpscope", "v2_3_72_1.html#autotoc_md353", null ],
                [ "yarpmanager", "v2_3_72_1.html#autotoc_md354", null ],
                [ "yarpmotorgui", "v2_3_72_1.html#autotoc_md355", null ],
                [ "yarplogger", "v2_3_72_1.html#autotoc_md356", null ]
              ] ],
              [ "Devices", "v2_3_72_1.html#autotoc_md357", [
                [ "<tt>ControlBoardRemapper</tt>", "v2_3_72_1.html#autotoc_md358", null ],
                [ "<tt>depthCamera</tt>", "v2_3_72_1.html#autotoc_md359", null ],
                [ "<tt>AnalogWrapper</tt>", "v2_3_72_1.html#autotoc_md360", null ]
              ] ],
              [ "Bindings", "v2_3_72_1.html#autotoc_md361", null ]
            ] ],
            [ "Contributors", "v2_3_72_1.html#autotoc_md362", null ]
          ] ]
        ] ],
        [ "YARP 2.3.72 (2018-02-12)", "v2_3_72.html", [
          [ "YARP 2.3.72 Release Notes", "v2_3_72.html#autotoc_md316", [
            [ "Important Changes", "v2_3_72.html#autotoc_md317", [
              [ "Libraries", "v2_3_72.html#autotoc_md318", [
                [ "<tt>YARP_OS</tt>", "v2_3_72.html#autotoc_md319", null ]
              ] ]
            ] ],
            [ "New Features", "v2_3_72.html#autotoc_md320", [
              [ "Libraries", "v2_3_72.html#autotoc_md321", [
                [ "<tt>YARP_OS</tt>", "v2_3_72.html#autotoc_md322", null ],
                [ "<tt>YARP_dev</tt>", "v2_3_72.html#autotoc_md323", null ],
                [ "<tt>YARP_serversql</tt>", "v2_3_72.html#autotoc_md324", null ]
              ] ],
              [ "Carriers", "v2_3_72.html#autotoc_md325", null ],
              [ "Devices", "v2_3_72.html#autotoc_md326", [
                [ "<tt>ovrheadset</tt>", "v2_3_72.html#autotoc_md327", null ],
                [ "<tt>Map2DServer</tt>", "v2_3_72.html#autotoc_md328", null ],
                [ "<tt>laserHokuyo</tt>", "v2_3_72.html#autotoc_md329", null ]
              ] ],
              [ "GUIs", "v2_3_72.html#autotoc_md330", [
                [ "<tt>yarpmanager</tt>", "v2_3_72.html#autotoc_md331", null ]
              ] ],
              [ "RTF Plugins", "v2_3_72.html#autotoc_md332", null ],
              [ "Bindings", "v2_3_72.html#autotoc_md333", [
                [ "Java", "v2_3_72.html#autotoc_md334", null ]
              ] ]
            ] ],
            [ "Bug Fixes", "v2_3_72.html#autotoc_md335", [
              [ "Libraries", "v2_3_72.html#autotoc_md336", [
                [ "<tt>YARP_OS</tt>", "v2_3_72.html#autotoc_md337", null ],
                [ "<tt>YARP_sig</tt>", "v2_3_72.html#autotoc_md338", null ]
              ] ],
              [ "GUIs", "v2_3_72.html#autotoc_md339", [
                [ "yarpmanager", "v2_3_72.html#autotoc_md340", null ],
                [ "yarpdataplayer", "v2_3_72.html#autotoc_md341", null ]
              ] ]
            ] ],
            [ "Contributors", "v2_3_72.html#autotoc_md342", null ]
          ] ]
        ] ],
        [ "YARP 2.3.70.2 (2017-12-11)", "v2_3_70_2.html", [
          [ "YARP 2.3.70.2 Release Notes", "v2_3_70_2.html#autotoc_md303", [
            [ "Important Changes", "v2_3_70_2.html#autotoc_md304", [
              [ "Libraries", "v2_3_70_2.html#autotoc_md305", [
                [ "<tt>YARP_OS</tt>", "v2_3_70_2.html#autotoc_md306", null ],
                [ "<tt>YARP_math</tt>", "v2_3_70_2.html#autotoc_md307", null ]
              ] ],
              [ "Carriers", "v2_3_70_2.html#autotoc_md308", null ],
              [ "Build System", "v2_3_70_2.html#autotoc_md309", null ]
            ] ],
            [ "Bug Fixes", "v2_3_70_2.html#autotoc_md310", [
              [ "Libraries", "v2_3_70_2.html#autotoc_md311", [
                [ "<tt>YARP_OS</tt>", "v2_3_70_2.html#autotoc_md312", null ],
                [ "<tt>YARP_dev</tt>", "v2_3_70_2.html#autotoc_md313", null ]
              ] ],
              [ "Tools", "v2_3_70_2.html#autotoc_md314", null ]
            ] ],
            [ "Contributors", "v2_3_70_2.html#autotoc_md315", null ]
          ] ]
        ] ],
        [ "YARP 2.3.70.1 (2017-09-21)", "v2_3_70_1.html", [
          [ "YARP 2.3.70.1 Release Notes", "v2_3_70_1.html#autotoc_md291", [
            [ "Bug Fixes", "v2_3_70_1.html#autotoc_md292", [
              [ "CMake Modules", "v2_3_70_1.html#autotoc_md293", null ],
              [ "Libraries", "v2_3_70_1.html#autotoc_md294", [
                [ "YARP_OS", "v2_3_70_1.html#autotoc_md295", null ]
              ] ],
              [ "YARP_dev", "v2_3_70_1.html#autotoc_md296", [
                [ "YARP_manager", "v2_3_70_1.html#autotoc_md297", null ]
              ] ],
              [ "Devices", "v2_3_70_1.html#autotoc_md298", [
                [ "rplidar2", "v2_3_70_1.html#autotoc_md299", null ]
              ] ],
              [ "GUIs", "v2_3_70_1.html#autotoc_md300", [
                [ "yarpview", "v2_3_70_1.html#autotoc_md301", null ]
              ] ]
            ] ],
            [ "Contributors", "v2_3_70_1.html#autotoc_md302", null ]
          ] ]
        ] ],
        [ "YARP 2.3.70 (2017-06-15)", "v2_3_70.html", [
          [ "YARP 2.3.70 Release Notes", "v2_3_70.html#autotoc_md242", [
            [ "Important Changes", "v2_3_70.html#autotoc_md243", [
              [ "System Configuration", "v2_3_70.html#autotoc_md244", null ],
              [ "Build System", "v2_3_70.html#autotoc_md245", null ],
              [ "CMake Modules", "v2_3_70.html#autotoc_md246", null ],
              [ "Libraries", "v2_3_70.html#autotoc_md247", [
                [ "<tt>YARP_conf</tt>", "v2_3_70.html#autotoc_md248", null ],
                [ "<tt>YARP_OS</tt>", "v2_3_70.html#autotoc_md249", null ],
                [ "<tt>YARP_dev</tt>", "v2_3_70.html#autotoc_md250", null ],
                [ "<tt>YARP_math</tt>", "v2_3_70.html#autotoc_md251", null ]
              ] ]
            ] ],
            [ "New Features", "v2_3_70.html#autotoc_md252", [
              [ "CMake Modules", "v2_3_70.html#autotoc_md253", null ],
              [ "Libraries", "v2_3_70.html#autotoc_md254", [
                [ "<tt>YARP_OS</tt>", "v2_3_70.html#autotoc_md255", null ],
                [ "<tt>YARP_dev</tt>", "v2_3_70.html#autotoc_md256", null ],
                [ "<tt>YARP_math</tt>", "v2_3_70.html#autotoc_md257", null ]
              ] ],
              [ "Tools", "v2_3_70.html#autotoc_md258", [
                [ "<tt>yarpidl_rosmsg</tt>", "v2_3_70.html#autotoc_md259", null ]
              ] ],
              [ "GUIs", "v2_3_70.html#autotoc_md260", [
                [ "<tt>yarplaserscannergui</tt>", "v2_3_70.html#autotoc_md261", null ],
                [ "<tt>yarpview</tt>", "v2_3_70.html#autotoc_md262", null ],
                [ "<tt>yarpmotorgui</tt>:", "v2_3_70.html#autotoc_md263", null ],
                [ "<tt>yarpmanager</tt>", "v2_3_70.html#autotoc_md264", null ]
              ] ],
              [ "Carriers", "v2_3_70.html#autotoc_md265", null ],
              [ "Devices", "v2_3_70.html#autotoc_md266", [
                [ "<tt>AnalogWrapper</tt>", "v2_3_70.html#autotoc_md267", null ],
                [ "<tt>controlboardwrapper</tt>", "v2_3_70.html#autotoc_md268", null ],
                [ "<tt>TestFrameGrabber</tt>", "v2_3_70.html#autotoc_md269", null ],
                [ "<tt>ovrheadset</tt>", "v2_3_70.html#autotoc_md270", null ],
                [ "<tt>RemoteControlBoard</tt>", "v2_3_70.html#autotoc_md271", null ],
                [ "<tt>ServerFrameGrabber</tt>", "v2_3_70.html#autotoc_md272", null ],
                [ "<tt>TestFrameGrabber</tt>", "v2_3_70.html#autotoc_md273", null ]
              ] ],
              [ "RTF Plugins", "v2_3_70.html#autotoc_md274", null ],
              [ "Bindings", "v2_3_70.html#autotoc_md275", null ]
            ] ],
            [ "Bug Fixes", "v2_3_70.html#autotoc_md276", [
              [ "Libraries", "v2_3_70.html#autotoc_md277", [
                [ "<tt>YARP_OS</tt>", "v2_3_70.html#autotoc_md278", null ],
                [ "<tt>YARP_dev</tt>", "v2_3_70.html#autotoc_md279", null ]
              ] ],
              [ "Tools", "v2_3_70.html#autotoc_md280", [
                [ "<tt>yarprobotinterface</tt>", "v2_3_70.html#autotoc_md281", null ],
                [ "<tt>yarpidl_rosmsg</tt>", "v2_3_70.html#autotoc_md282", null ]
              ] ],
              [ "GUIs", "v2_3_70.html#autotoc_md283", [
                [ "<tt>yarpmotorgui</tt>", "v2_3_70.html#autotoc_md284", null ],
                [ "<tt>yarpmanager</tt>", "v2_3_70.html#autotoc_md285", null ]
              ] ],
              [ "Devices", "v2_3_70.html#autotoc_md286", [
                [ "<tt>laserFromDepth</tt>", "v2_3_70.html#autotoc_md287", null ],
                [ "<tt>RGBDSensorWrapper</tt>", "v2_3_70.html#autotoc_md288", null ],
                [ "<tt>imuBosch_BNO055</tt>", "v2_3_70.html#autotoc_md289", null ]
              ] ]
            ] ],
            [ "Contributors", "v2_3_70.html#autotoc_md290", null ]
          ] ]
        ] ],
        [ "YARP 2.3.68.1 (2017-06-15)", "v2_3_68_1.html", [
          [ "YARP 2.3.68.1 Release Notes", "v2_3_68_1.html#autotoc_md204", [
            [ "Important Changes", "v2_3_68_1.html#autotoc_md205", [
              [ "Build System", "v2_3_68_1.html#autotoc_md206", null ],
              [ "Devices", "v2_3_68_1.html#autotoc_md207", [
                [ "depthCamera", "v2_3_68_1.html#autotoc_md208", null ]
              ] ]
            ] ],
            [ "New Features", "v2_3_68_1.html#autotoc_md209", [
              [ "Build System", "v2_3_68_1.html#autotoc_md210", null ],
              [ "Devices", "v2_3_68_1.html#autotoc_md211", null ]
            ] ],
            [ "Bug Fixes", "v2_3_68_1.html#autotoc_md212", [
              [ "Build System", "v2_3_68_1.html#autotoc_md213", null ],
              [ "CMake Modules", "v2_3_68_1.html#autotoc_md214", null ],
              [ "Libraries", "v2_3_68_1.html#autotoc_md215", [
                [ "YARP_OS", "v2_3_68_1.html#autotoc_md216", null ],
                [ "YARP_sig", "v2_3_68_1.html#autotoc_md217", null ],
                [ "YARP_dev", "v2_3_68_1.html#autotoc_md218", null ],
                [ "YARP_math", "v2_3_68_1.html#autotoc_md219", null ]
              ] ],
              [ "Private libraries", "v2_3_68_1.html#autotoc_md220", [
                [ "YARP_manager", "v2_3_68_1.html#autotoc_md221", null ]
              ] ],
              [ "Tools", "v2_3_68_1.html#autotoc_md222", [
                [ "<tt>yarprobotinterface</tt>", "v2_3_68_1.html#autotoc_md223", null ],
                [ "<tt>yarpidl_rosmsg</tt>", "v2_3_68_1.html#autotoc_md224", null ],
                [ "<tt>yarpdataplayer</tt>", "v2_3_68_1.html#autotoc_md225", null ]
              ] ],
              [ "GUIs", "v2_3_68_1.html#autotoc_md226", [
                [ "yarpview", "v2_3_68_1.html#autotoc_md227", null ],
                [ "yarpscope", "v2_3_68_1.html#autotoc_md228", null ],
                [ "yarpmanager", "v2_3_68_1.html#autotoc_md229", null ],
                [ "yarplaserscannergui", "v2_3_68_1.html#autotoc_md230", null ],
                [ "yarpbatterygui", "v2_3_68_1.html#autotoc_md231", null ]
              ] ],
              [ "Carriers", "v2_3_68_1.html#autotoc_md232", null ],
              [ "Devices", "v2_3_68_1.html#autotoc_md233", [
                [ "fakeMotionControl", "v2_3_68_1.html#autotoc_md234", null ],
                [ "depthCamera", "v2_3_68_1.html#autotoc_md235", null ],
                [ "fakeLaser", "v2_3_68_1.html#autotoc_md236", null ],
                [ "rangeFinder2DWrapper", "v2_3_68_1.html#autotoc_md237", null ],
                [ "rpLidar", "v2_3_68_1.html#autotoc_md238", null ]
              ] ],
              [ "Bindings", "v2_3_68_1.html#autotoc_md239", null ]
            ] ],
            [ "Contributors", "v2_3_68_1.html#autotoc_md240", null ]
          ] ]
        ] ],
        [ "YARP 2.3.68 (2016-11-28)", "v2_3_68.html", [
          [ "YARP 2.3.68 Release Notes", "v2_3_68.html#autotoc_md179", [
            [ "Important Changes", "v2_3_68.html#autotoc_md180", [
              [ "Dependencies", "v2_3_68.html#autotoc_md181", null ],
              [ "YARP_OS", "v2_3_68.html#autotoc_md182", null ],
              [ "YARP_sig", "v2_3_68.html#autotoc_md183", null ],
              [ "YARP_dev", "v2_3_68.html#autotoc_md184", null ],
              [ "YARP_gsl", "v2_3_68.html#autotoc_md185", null ],
              [ "YARP_math", "v2_3_68.html#autotoc_md186", null ],
              [ "CMake Modules", "v2_3_68.html#autotoc_md187", null ],
              [ "Tools", "v2_3_68.html#autotoc_md188", null ],
              [ "GUIs", "v2_3_68.html#autotoc_md189", null ],
              [ "Devices", "v2_3_68.html#autotoc_md190", null ]
            ] ],
            [ "Bug Fixes", "v2_3_68.html#autotoc_md191", [
              [ "YARP_OS", "v2_3_68.html#autotoc_md192", null ],
              [ "Carriers", "v2_3_68.html#autotoc_md193", null ],
              [ "Devices", "v2_3_68.html#autotoc_md194", null ],
              [ "GUIs", "v2_3_68.html#autotoc_md195", null ]
            ] ],
            [ "New Features", "v2_3_68.html#autotoc_md196", [
              [ "YARP_OS", "v2_3_68.html#autotoc_md197", null ],
              [ "YARP_math", "v2_3_68.html#autotoc_md198", null ],
              [ "YARP_dev", "v2_3_68.html#autotoc_md199", null ],
              [ "Carriers", "v2_3_68.html#autotoc_md200", null ],
              [ "Devices", "v2_3_68.html#autotoc_md201", null ],
              [ "GUIs", "v2_3_68.html#autotoc_md202", null ]
            ] ],
            [ "Contributors", "v2_3_68.html#autotoc_md203", null ]
          ] ]
        ] ],
        [ "YARP 2.3.66.2 (2016-11-28)", "v2_3_66_2.html", [
          [ "YARP 2.3.66.2 Release Notes", "v2_3_66_2.html#autotoc_md171", [
            [ "Important Changes", "v2_3_66_2.html#autotoc_md172", null ],
            [ "Bug Fixes", "v2_3_66_2.html#autotoc_md173", [
              [ "YARP_OS", "v2_3_66_2.html#autotoc_md174", null ],
              [ "YARP_dev", "v2_3_66_2.html#autotoc_md175", null ],
              [ "GUIs", "v2_3_66_2.html#autotoc_md176", null ],
              [ "Devices", "v2_3_66_2.html#autotoc_md177", null ]
            ] ],
            [ "Contributors", "v2_3_66_2.html#autotoc_md178", null ]
          ] ]
        ] ],
        [ "YARP 2.3.66.1 (2016-10-20)", "v2_3_66_1.html", [
          [ "YARP 2.3.66.1 Release Notes", "v2_3_66_1.html#autotoc_md158", [
            [ "Important Changes", "v2_3_66_1.html#autotoc_md159", [
              [ "YARP_dev", "v2_3_66_1.html#autotoc_md160", null ]
            ] ],
            [ "Bug Fixes", "v2_3_66_1.html#autotoc_md161", [
              [ "YARP_OS", "v2_3_66_1.html#autotoc_md162", null ],
              [ "YARP_DEV", "v2_3_66_1.html#autotoc_md163", null ],
              [ "Modules", "v2_3_66_1.html#autotoc_md164", null ],
              [ "Tools", "v2_3_66_1.html#autotoc_md165", null ],
              [ "GUIs", "v2_3_66_1.html#autotoc_md166", null ],
              [ "IDLs", "v2_3_66_1.html#autotoc_md167", null ],
              [ "Bindings", "v2_3_66_1.html#autotoc_md168", null ],
              [ "Build System", "v2_3_66_1.html#autotoc_md169", null ]
            ] ],
            [ "Contributors", "v2_3_66_1.html#autotoc_md170", null ]
          ] ]
        ] ],
        [ "YARP 2.3.66 (2016-06-01)", "v2_3_66.html", [
          [ "YARP 2.3.66 Release Notes", "v2_3_66.html#autotoc_md149", [
            [ "Important Changes", "v2_3_66.html#autotoc_md150", [
              [ "YARP_dev", "v2_3_66.html#autotoc_md151", null ]
            ] ],
            [ "Bug Fixes", "v2_3_66.html#autotoc_md152", [
              [ "CMake Modules", "v2_3_66.html#autotoc_md153", null ],
              [ "YARP_dev", "v2_3_66.html#autotoc_md154", null ],
              [ "Modules", "v2_3_66.html#autotoc_md155", null ],
              [ "GUIs", "v2_3_66.html#autotoc_md156", null ]
            ] ],
            [ "Contributors", "v2_3_66.html#autotoc_md157", null ]
          ] ]
        ] ],
        [ "YARP 2.3.65 (2016-05-13)", "v2_3_65.html", [
          [ "YARP 2.3.65 Release Notes", "v2_3_65.html#autotoc_md134", [
            [ "Important Changes", "v2_3_65.html#autotoc_md135", null ],
            [ "Bug Fixes", "v2_3_65.html#autotoc_md136", [
              [ "YARP_OS", "v2_3_65.html#autotoc_md137", null ]
            ] ],
            [ "New Features", "v2_3_65.html#autotoc_md138", [
              [ "YARP_OS", "v2_3_65.html#autotoc_md139", null ],
              [ "yarprobotinterface", "v2_3_65.html#autotoc_md140", null ],
              [ "yarpmanager++", "v2_3_65.html#autotoc_md141", null ]
            ] ],
            [ "Deprecated Features", "v2_3_65.html#autotoc_md142", [
              [ "YARP_OS", "v2_3_65.html#autotoc_md143", null ],
              [ "YARP_dev", "v2_3_65.html#autotoc_md144", null ],
              [ "Devices", "v2_3_65.html#autotoc_md145", null ],
              [ "Tools", "v2_3_65.html#autotoc_md146", null ],
              [ "GUIs", "v2_3_65.html#autotoc_md147", null ]
            ] ],
            [ "Contributors", "v2_3_65.html#autotoc_md148", null ]
          ] ]
        ] ],
        [ "YARP 2.3.64 (2015-06-15)", "v2_3_64.html", [
          [ "Contributors", "v2_3_64.html#autotoc_md133", null ]
        ] ],
        [ "YARP 2.3.63 (2014-07-14)", "v2_3_63.html", [
          [ "Contributors", "v2_3_63.html#autotoc_md132", null ]
        ] ],
        [ "YARP 2.3.62 (2014-02-19)", "v2_3_62.html", [
          [ "Contributors", "v2_3_62.html#autotoc_md131", null ]
        ] ],
        [ "YARP 2.3.61 (2014-01-31)", "v2_3_61.html", [
          [ "Contributors", "v2_3_61.html#autotoc_md130", null ]
        ] ],
        [ "YARP 2.3.60 (2014-01-29)", "v2_3_60.html", [
          [ "Contributors", "v2_3_60.html#autotoc_md129", null ]
        ] ],
        [ "YARP 2.3.22 (2013-07-26)", "v2_3_22.html", [
          [ "Contributors", "v2_3_22.html#autotoc_md124", null ]
        ] ],
        [ "YARP 2.3.21 (2013-07-08)", "v2_3_21.html", [
          [ "Contributors", "v2_3_21.html#autotoc_md123", null ]
        ] ],
        [ "YARP 2.3.20.1 (2012-12-19)", "v2_3_20_1.html", [
          [ "Contributors", "v2_3_20_1.html#autotoc_md122", null ]
        ] ],
        [ "YARP 2.3.20 (2012-11-23)", "v2_3_20.html", [
          [ "Contributors", "v2_3_20.html#autotoc_md121", null ]
        ] ],
        [ "YARP 2.3.19 (2012-07-05)", "v2_3_19.html", [
          [ "Contributors", "v2_3_19.html#autotoc_md119", null ]
        ] ],
        [ "YARP 2.3.15 (2012-01-27)", "v2_3_15.html", [
          [ "Contributors", "v2_3_15.html#autotoc_md118", null ]
        ] ],
        [ "YARP 2.3.14 (2011-12-13)", "v2_3_14.html", [
          [ "Contributors", "v2_3_14.html#autotoc_md117", null ]
        ] ],
        [ "YARP 2.3.12 (2011-09-13)", "v2_3_12.html", [
          [ "Contributors", "v2_3_12.html#autotoc_md116", null ]
        ] ],
        [ "YARP 2.3.10 (2011-08-19)", "v2_3_10.html", [
          [ "Contributors", "v2_3_10.html#autotoc_md115", null ]
        ] ],
        [ "YARP 2.3.9 (2011-08-19)", "v2_3_9.html", [
          [ "Contributors", "v2_3_9.html#autotoc_md364", null ]
        ] ],
        [ "YARP 2.3.8 (2011-07-25)", "v2_3_8.html", [
          [ "Contributors", "v2_3_8.html#autotoc_md363", null ]
        ] ],
        [ "YARP 2.3.7 (2011-07-22)", "v2_3_7.html", [
          [ "Contributors", "v2_3_7.html#autotoc_md241", null ]
        ] ],
        [ "YARP 2.3.6 (2011-07-11)", "v2_3_6.html", [
          [ "Contributors", "v2_3_6.html#autotoc_md128", null ]
        ] ],
        [ "YARP 2.3.5 (2011-06-24)", "v2_3_5.html", [
          [ "Contributors", "v2_3_5.html#autotoc_md127", null ]
        ] ],
        [ "YARP 2.3.4 (2011-05-27)", "v2_3_4.html", [
          [ "Contributors", "v2_3_4.html#autotoc_md126", null ]
        ] ],
        [ "YARP 2.3.3 (2010-12-17)", "v2_3_3.html", [
          [ "Contributors", "v2_3_3.html#autotoc_md125", null ]
        ] ],
        [ "YARP 2.3.2 (2010-11-29)", "v2_3_2.html", [
          [ "Contributors", "v2_3_2.html#autotoc_md120", null ]
        ] ],
        [ "YARP 2.3.1 (2010-09-21)", "v2_3_1.html", [
          [ "Contributors", "v2_3_1.html#autotoc_md114", null ]
        ] ],
        [ "YARP 2.3.0 (2010-07-01)", "v2_3_0.html", [
          [ "Contributors", "v2_3_0.html#autotoc_md113", null ]
        ] ],
        [ "YARP 2.2.7 (2010-05-04)", "v2_2_7.html", [
          [ "Contributors", "v2_2_7.html#autotoc_md112", null ]
        ] ],
        [ "YARP 2.2.6 (2010-01-20)", "v2_2_6.html", [
          [ "Contributors", "v2_2_6.html#autotoc_md111", null ]
        ] ],
        [ "YARP 2.2.5 (2009-12-04)", "v2_2_5.html", [
          [ "Contributors", "v2_2_5.html#autotoc_md110", null ]
        ] ],
        [ "YARP 2.2.4 (2009-09-09)", "v2_2_4.html", [
          [ "Contributors", "v2_2_4.html#autotoc_md109", null ]
        ] ],
        [ "YARP 2.2.3 (2009-05-22)", "v2_2_3.html", [
          [ "Contributors", "v2_2_3.html#autotoc_md108", null ]
        ] ],
        [ "YARP 2.2.2 (2008-11-20)", "v2_2_2.html", [
          [ "Contributors", "v2_2_2.html#autotoc_md107", null ]
        ] ],
        [ "YARP 2.2.1 (2008-07-08)", "v2_2_1.html", [
          [ "Contributors", "v2_2_1.html#autotoc_md106", null ]
        ] ],
        [ "YARP 2.2.0 (2008-04-09)", "v2_2_0.html", [
          [ "Contributors", "v2_2_0.html#autotoc_md105", null ]
        ] ],
        [ "YARP 2.1.9 (2008-17-03)", "v2_1_9.html", [
          [ "Contributors", "v2_1_9.html#autotoc_md104", null ]
        ] ],
        [ "YARP 2.1.8 (2007-11-20)", "v2_1_8.html", [
          [ "Contributors", "v2_1_8.html#autotoc_md103", null ]
        ] ],
        [ "YARP 2.1.7 (2007-09-25)", "v2_1_7.html", [
          [ "Contributors", "v2_1_7.html#autotoc_md102", null ]
        ] ],
        [ "YARP 2.1.6 (2007-07-26)", "v2_1_6.html", [
          [ "Contributors", "v2_1_6.html#autotoc_md101", null ]
        ] ],
        [ "YARP 2.1.5 (2007-06-04)", "v2_1_5.html", [
          [ "Contributors", "v2_1_5.html#autotoc_md100", null ]
        ] ],
        [ "YARP 2.1.4 (2007-04-04)", "v2_1_4.html", [
          [ "Contributors", "v2_1_4.html#autotoc_md99", null ]
        ] ],
        [ "YARP 2.1.3 (2007-02-22)", "v2_1_3.html", [
          [ "Contributors", "v2_1_3.html#autotoc_md98", null ]
        ] ],
        [ "YARP 2.1.0 (2006-10-28)", "v2_1_0.html", [
          [ "Contributors", "v2_1_0.html#autotoc_md97", null ]
        ] ],
        [ "YARP 2.0.4 (2006-07-05)", "v2_0_4.html", [
          [ "Contributors", "v2_0_4.html#autotoc_md96", null ]
        ] ]
      ] ],
      [ "Contributing to YARP", "contributing.html", [
        [ "Code Style", "contributing.html#autotoc_md1212", [
          [ "C++", "contributing.html#autotoc_md1213", [
            [ "Header guards", "contributing.html#autotoc_md1214", null ]
          ] ],
          [ "CMake", "contributing.html#autotoc_md1215", null ],
          [ "Git", "contributing.html#autotoc_md1216", null ]
        ] ],
        [ "Workflow", "contributing.html#autotoc_md1217", [
          [ "Stable branches: yarp-3.x", "contributing.html#autotoc_md1218", null ],
          [ "Development branch: master", "contributing.html#autotoc_md1220", null ],
          [ "Example", "contributing.html#autotoc_md1221", null ],
          [ "Terminology", "contributing.html#autotoc_md1222", null ]
        ] ],
        [ "Policies", "contributing.html#autotoc_md1223", [
          [ "Deprecated Features", "contributing.html#autotoc_md1224", null ],
          [ "Impl Classes", "contributing.html#autotoc_md1225", null ],
          [ "Supported Systems", "contributing.html#autotoc_md1226", null ]
        ] ]
      ] ],
      [ "Deprecated List", "deprecated.html", null ],
      [ "Todo List", "todo.html", null ]
    ] ],
    [ "API Documentation", "usergroup1.html", [
      [ "Namespace List", "namespaces.html", [
        [ "Namespace List", "namespaces.html", "namespaces_dup" ],
        [ "Namespace Members", "namespacemembers.html", [
          [ "All", "namespacemembers.html", "namespacemembers_dup" ],
          [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
          [ "Variables", "namespacemembers_vars.html", null ],
          [ "Typedefs", "namespacemembers_type.html", null ],
          [ "Enumerations", "namespacemembers_enum.html", null ],
          [ "Enumerator", "namespacemembers_eval.html", null ]
        ] ]
      ] ],
      [ "Class List", "annotated.html", [
        [ "Class List", "annotated.html", "annotated_dup" ],
        [ "Class Index", "classes.html", null ],
        [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
        [ "Class Members", "functions.html", [
          [ "All", "functions.html", "functions_dup" ],
          [ "Functions", "functions_func.html", "functions_func" ],
          [ "Variables", "functions_vars.html", "functions_vars" ],
          [ "Typedefs", "functions_type.html", "functions_type" ],
          [ "Enumerations", "functions_enum.html", null ],
          [ "Enumerator", "functions_eval.html", "functions_eval" ],
          [ "Properties", "functions_prop.html", null ],
          [ "Related Symbols", "functions_rela.html", null ]
        ] ]
      ] ],
      [ "File List", "files.html", [
        [ "File List", "files.html", "files_dup" ],
        [ "File Members", "globals.html", [
          [ "All", "globals.html", "globals_dup" ],
          [ "Functions", "globals_func.html", "globals_func" ],
          [ "Variables", "globals_vars.html", "globals_vars" ],
          [ "Typedefs", "globals_type.html", null ],
          [ "Enumerations", "globals_enum.html", null ],
          [ "Enumerator", "globals_eval.html", null ],
          [ "Macros", "globals_defs.html", "globals_defs" ]
        ] ]
      ] ],
      [ "Examples", "examples.html", "examples" ]
    ] ]
  ] ]
];

var NAVTREEINDEX =
[
"AbstractCarrier_8cpp.html",
"CameraConfigData_8h_source.html",
"ControlBoard__nws__yarp__ParamsParser_8cpp_source.html",
"FakeDeviceWrapper_8cpp_source.html",
"FakeSpeechTranscription_8cpp.html",
"GenericVocabs_8h.html#ac991d7fbc5519a47d950cc81e29c76fb",
"IControlMode_8h.html#a87f48a2d148929afdea641e730a5d111",
"IFrameGrabberImageTest_8h.html#a87afea140f47bdbe38c2b84ae4c3ee77",
"IMotor_8h.html#aa85c9213c237fb62ba8cd9c42b0d64d7",
"ISpeechSynthesizerMsgs_8h.html",
"Image_8copyPixels_8cpp.html#a68c62af1895c1847f6618daf67ad644e",
"Imu__nwc__ros2_8cpp.html#a525335710b53cb064ca56b936120431e",
"Localization2D__nws__ros2__ParamsParser_8cpp_source.html",
"Map2D__nws__ros2_8cpp.html#a525335710b53cb064ca56b936120431e",
"MpiComm_8cpp.html#a10100259a8f21da411e7cc63cd043834",
"NetworkClock_8h_source.html",
"PidEnums_8h.html#aa374d8f93250b1d1fdd13c7c23fe1aa8ad83e9b0c6b9339aaeb08d2a04ae9e34d",
"PortCoreOutputUnit_8h.html",
"RGBDSensor__nwc__yarp_8cpp_source.html",
"Ros2RGBDConversionUtils_8h.html",
"ShmemLogComponent_8cpp_source.html",
"TcpConnector_8cpp.html",
"Types_8h.html#af28ddeab763114e182691c93262dd19fa3df9dd1ea3a79c065fa79f804a62330d",
"WireState_8h_source.html",
"chatBot__nwc__yarp__test_8cpp.html",
"classAudioRecorder__nwc__yarp.html#a9cf5eb2292ee59bf60b0b9f3e177b809",
"classBattery__nws__yarp.html#ada34ff2f7b530f6f358c5d15c193e14b",
"classBuilderScene.html#ae3748311fc1abe4b81a46954837ef1ed",
"classControlBoardMsgs.html#a46bf3d2f10b5573395e96430d5df51a5",
"classControlBoardMsgs__calibrateAxisWithParamsRPC__helper_1_1Command.html#a27253c959a35b7df59cabb3e1c60bbc7",
"classControlBoardMsgs__checkMotionDoneOneRPC__helper_1_1Command.html#a83cee4846562f90eb5c6b053afd7df76",
"classControlBoardMsgs__getAutoBrakeEnabledRPC__helper_1_1Command.html#a82d0b42dd0e2466f5a660c1dcf37f4f4",
"classControlBoardMsgs__getControlModeOneRPC__helper_1_1Command.html#adcf6a061999aee9b646e316e01485112",
"classControlBoardMsgs__getDutyCycleOneRPC__helper.html",
"classControlBoardMsgs__getEncoderTimedAllRPC__helper.html#a99e7c790c4e37c3f1b9852e638236885",
"classControlBoardMsgs__getInteractionModesGroupRPC__helper.html#ab828cce571c5ce83ae8102e69fead35e",
"classControlBoardMsgs__getMotorEncoderCountsPerRevolutionRPC__helper_1_1Command.html",
"classControlBoardMsgs__getNominalCurrentRPC__helper_1_1Command.html#a4c2fa5421fd2fcaf2e0247bfd61c706c",
"classControlBoardMsgs__getPidErrorLimitsRPC__helper_1_1Command.html#a82d62423413e7026db5eef1aaa031eac",
"classControlBoardMsgs__getPidOutputRPC__helper_1_1Command.html#a6261d36944a7b0c8ed7fa22f2c78689e",
"classControlBoardMsgs__getPowerSupplyVoltageRPC__helper.html#ab48195187210e52f21f0088669153608",
"classControlBoardMsgs__getRefPositionOneRPC__helper_1_1Command.html#a4d963573a0d6acfb42dc9679aeb8bbe4",
"classControlBoardMsgs__getRemoteVariableRPC__helper_1_1Command.html#a1db2714119c31b1d6e372c5d25b466a2",
"classControlBoardMsgs__getTargetVelocityOneRPC__helper_1_1Command.html#aa69c81dbfcb016ead35a7f2fe06586bc",
"classControlBoardMsgs__getTrajAccelerationGroupRPC__helper_1_1Reply.html#aacfbd3975d8f2612805a3f12ef2004e7",
"classControlBoardMsgs__homingWholePartRPC__helper_1_1Reply.html#ae62a1e72f1b5a4392494a286d0b41523",
"classControlBoardMsgs__positionMoveGroupRPC__helper.html#a0505d49beb42803032d76f296b602a31",
"classControlBoardMsgs__resetEncoderAllRPC__helper.html#a0fca9c238ac725607ce973616f12ec0d",
"classControlBoardMsgs__setControlModeAllRPC__helper.html#a385a51f7eb916d46c93b2e34755bc555",
"classControlBoardMsgs__setImpedanceOffsetRPC__helper_1_1Reply.html#a13cf2ee3ac4edd9120b764ec6697d2fc",
"classControlBoardMsgs__setMotorEncoderCountsPerRevolutionRPC__helper_1_1Command.html#a6a6accfcfdff23fd7dfb4ab382b061f9",
"classControlBoardMsgs__setPidErrorLimitRPC__helper_1_1Command.html",
"classControlBoardMsgs__setPidsRPC__helper.html#a2e7d2d93d6bc5b36c9ec1d88afbaa7ac",
"classControlBoardMsgs__setRefDutyCycleGroupRPC__helper_1_1Reply.html#a01277b3696f03675e38994f487ed9f71",
"classControlBoardMsgs__setRefTorqueOneRPC__helper_1_1Command.html#a960b0e50ec06e12fec5bdc0fa724838f",
"classControlBoardMsgs__setTrajAccelerationsAllRPC__helper_1_1Command.html",
"classControlBoardMsgs__stopGroupRPC__helper.html#aea79d1b3a5960f58338dfcba53132289",
"classControlBoardRPCd.html#a5ad068cf4f5cd2cc20f88821afc01727",
"classControlBoardRemappingEngine.html#a6abdc57d8f4f9888d2ca63219084b283",
"classControlBoard__nwc__yarp.html#a83540a37fdc017f4dc38c1f4827ac410",
"classConversationModel.html#a2e2e070b93c226b197e14ffc39bceffe",
"classDeviceBundler__ParamsParser.html#acfbf187c583957bc793549ee13cc8271",
"classFSM_1_1StateMachineBase.html#a9cf85554b4835ff7720dbce21314335b",
"classFakeBatteryService__getBatteryStatusString__helper_1_1Command.html#ad743e8ffb5c6fb446817f0b49d6104e6",
"classFakeBatteryService__setBatteryStatus__helper_1_1Reply.html#a20e82643f793a1a3e8dd362e6bf2a131",
"classFakeDepthCameraDriver__mini.html#a5eda1ea2007aba5c7f8b24cae0e9f849",
"classFakeFrameGrabber__ParamsParser.html#a5b9dd654d7d7032ea63daece50470a0a",
"classFakeLaser.html#a0b03052a92113643b56583c3480bbc01",
"classFakeLaserWithMotor.html#af62ceb53f9be7728742741da50173de3a50a80955d8103a12da9fdc00f4dbbc6e",
"classFakeMotionControl.html#a357bb9e429c246eb6b102ffda89d33c4",
"classFakeMotionControl.html#acdbc27e95450198789785d5c40114e86",
"classFakeNavigation.html#a343664174e45052f625152861f7afaa8",
"classFakeSerialPort__ParamsParser.html#ad7d309e86db4b8b8191d7e00ed0c90cf",
"classFakeTestMsgs__doSomethingUnimplementedRPC__helper.html#a97ef849dd71c2480b667ba82bdbfbf92",
"classFrameGrabberMsgs.html#a108090ed5f3ee255a67c3627e61e1a2c",
"classFrameGrabberMsgs__getColorCodingMaskDC1394RPC__helper.html#a5adf3db439bd2da5e149bf135dd1b16c",
"classFrameGrabberMsgs__getHeightRPC__helper.html#ae9b68e50d5fd0cc249fad52eab0c1cc2",
"classFrameGrabberMsgs__getRgbHeightRPC__helper_1_1Command.html#ac2ed894c3e92ffc18ebe0a95ed2dce8e",
"classFrameGrabberMsgs__getVideoModeMaskDC1394RPC__helper.html#a766c23c271f1ef0c81796e4b748078eb",
"classFrameGrabberMsgs__setActiveRPC__helper.html#aaae79d1a7d13c2dac0b825bf8a859250",
"classFrameGrabberMsgs__setFeature1RPC__helper.html#a98698b698e772c7c8b1934e3f427c9a2",
"classFrameGrabberMsgs__setPowerDC1394RPC__helper.html#a16c42672437a4f2a45edd214d276cfdd",
"classFrameGrabberOf__ForwarderWithStream.html",
"classFrameTransformGetMultiplexer.html#a6d692ea04b87af5701f991e51af2d947",
"classFrameTransformStorageSetRPC.html#a2dc285f51dba1bcbf5ff4830ce4db861",
"classGPTDevice__ParamsParser.html#aad8b8bc271d9f576d9453d1168c9ca80",
"classGptTranscribeDevice.html#ac697d3d0ec5e8bd90ef1e16e9e876a61",
"classIAudioGrabberMsgs__getRecordingAudioBufferMaxSize__RPC__helper_1_1Command.html#a95cff737b1e6c9d4f223ee2b16db3d5d",
"classIAudioGrabberMsgs__stopRecording__RPC__helper_1_1Command.html#a9a224d4649e76de6418e8568b91af3c3",
"classIChatBotMsgs__setLanguageRPC__helper_1_1Command.html#a0724bee5269970706a8a30f580955ec2",
"classIFrameGrabberControlDC1394Msgs__return__getVideoModeMaskDC1394.html#affb147414838de857dee937ee6d20f74",
"classIFrameGrabberImageOf__return__getWidth.html#aaa6a1ce88a52c1fad9c05c649ef4ba00",
"classILocalization2DMsgs__set__initial__pose2__RPC__helper.html#a1490f3872807bb4a0250c6c43680f48c",
"classIMap2DMsgs__clear__all__maps__RPC__helper_1_1Command.html",
"classIMap2DMsgs__delete__object__RPC__helper_1_1Command.html#aba63069eb92d36db4879eb46eb958709",
"classIMap2DMsgs__get__area__RPC__helper_1_1Reply.html#a0c089437227f821d34d673b7e170b2d1",
"classIMap2DMsgs__get__path__RPC__helper.html#a4239e9f12a8a7489c5e21343346b0592",
"classIMap2DMsgs__remove__map__RPC__helper.html#a717be7de2d27009474e15614e60d3b8a",
"classIMap2DMsgs__save__maps__collection__RPC__helper.html#a10e2bfa92128278f81892e219a4857d0",
"classIMap2DRPCd.html#ac651221d286eda74b97aa19c7d84eabe",
"classINavigation2DMsgs__get__current__navigation__map__RPC__helper_1_1Command.html#a9b01444514bbcb528d25898fa248f8a7",
"classINavigation2DMsgs__goto__target__by__relative__location1__RPC__helper_1_1Reply.html#aed0c1bbbbac38a7bc1da8b313f78b200",
"classINavigation2DVelocityActionsMsgs__getLastVelocityCommandRPC__helper.html#a680358b2cfb5bd323f1c4ea52b60e0c3",
"classIRGBVisualParamsMsgs__return__getRgbResolution.html#ac75e7d347392a73a2712c01ba00a364b",
"classIRangefinder2DMsgs__getScanRate__RPC__helper_1_1Command.html#ac8ff50277a8e3789a88e313a80167f74",
"classIRobotDescriptionMsgs__getAllDevicesRPC__helper_1_1Reply.html#ab41c07932a02da5bc456b743007e8f8c",
"classISimulatedWorldMsgsImpl.html#ae07941ae3ad43979595f8b5a55e3e9c3",
"classISimulatedWorldMsgs__enableGravity__helper_1_1Reply.html#a3c09914666636bb07703f59e9be8336f",
"classISimulatedWorldMsgs__makeModel__helper.html#a024f00e0c895561e04d92a75aaac00da",
"classISpeechSynthesizerMsgs__get__pitch__helper.html#a4adcd14a152ae4cf8d42f347c171431f",
"classISpeechSynthesizerMsgs__synthesize__helper.html#acd732ed8beeb800a1930338e7697de38",
"classInterfaceFoCApiMock.html#a09b0fbfa75a1df4f331fe3b7c08bc3a8",
"classJoypadControl__nws__yarp.html#afbd9733a19de4ba9bed2ebe87e3fee2f",
"classLastGoalStorage.html#a3c75515f93a59a3da5e24248bc359213",
"classLogModel.html#a353e46163a73f90855ac31111c035404a141386d32b3817cf44f46c846cda247c",
"classMap2DStorage.html#aebc0120ae3d9fc5f47a3df93d680aa01",
"classMessageStack_1_1Private.html",
"classMonitorEventRecord.html#ab6a2e2ecd246d0498907a2c7ecdff755",
"classMultipleAnalogSensorsMetadata.html#a628b1e232148a9b91ad5b949f1af63aa",
"classNavigation2D__nwc__yarp.html#a94ccd58d7b5b73b19679474a732369f5",
"classOdometry2D__nwc__yarp.html#aba2b1e6f3a01417d8ef2c7e416b34c5e",
"classParamsFilesGenerator.html#af0a0ed2bc7f3521c5f691a382dcd8666",
"classPortAudioDeviceDriver.html#ab12c7635394468de3b42202def2ed2c1",
"classPriorityCarrier.html#a90597ea828fc7242fab580da897e3dd2",
"classRGBDSensorMsgs.html#a339dcd83e770efbdbc766c27663488a5",
"classRGBDSensorMsgs__getDepthFOVRPC__helper_1_1Reply.html#a4eef9a7f3dca67e0267c9ebf0721358a",
"classRGBDSensorMsgs__getFeature1RPC__helper.html#ae31bd38e1464f81546ec2878fd1028fa",
"classRGBDSensorMsgs__getRgbImageRPC__helper_1_1Command.html#a2c2fbac0a25e36991c3732df299b17a0",
"classRGBDSensorMsgs__hasFeatureRPC__helper.html",
"classRGBDSensorMsgs__setDepthClipPlanesRPC__helper_1_1Reply.html#a77651aa86fdcfb2fa9c8495562ea1e90",
"classRGBDSensorMsgs__setOnePushRPC__helper_1_1Command.html#a805922a2b493df63041275aeb1483b55",
"classRGBDSensor__nws__yarp__ParamsParser.html#a8a31911e340a86e9d00e2a139a645bae",
"classRangefinder2D__nwc__yarp__ParamsParser.html",
"classResourceFinder_1_1Private.html#ae67cdb150859a9cfdfbbf04ede430293",
"classRobotDescription__nws__yarp__ParamsParser.html#adf25bc81d49efcae00c2ce7b882c6535",
"classSegFault__ParamsParser.html#a2b54e2eb158f5b77eebfeb9995c2d405",
"classServer.html#a6c85f9189a8b3fd5354407b5a7ae0409",
"classSimulatedWorld__nws__yarp.html#affd646aae330e4aa28484ed61305f138",
"classStateExtendedInputPort.html",
"classTestMultipleContainers__testMap2__helper_1_1Command.html#affa3f56dbe36a5cbef5afac0b813a0f3",
"classTest__numbers2.html#af76fd043d73a8066f16b15f94546f811",
"classUSBCameraDriver.html#ae1a81f47316de21ba24c09f44568d685",
"classWatchdog.html#aa9f6b1b5e12e493cd981d488c3651385",
"classaction__class.html#a80cddbb6214eba2bb3cf5307fdabb429",
"classpylonCameraDriver.html#ab79a5685d46650e86ef8d555d4690f13",
"classreturn__getAllTransforms.html",
"classreturn__getEncoderAccelerationAll.html#a4054156b2a218243e52cc9304bd406e8",
"classreturn__getMotorEncoderAll.html#a76315e18e84c0ec86ce692137d96b7fd",
"classreturn__getPidOffset.html#afe2df66b2bafdf21cc284bde2422bff3",
"classreturn__getRefVelocityOne.html#a71ccd81dd9a9033bba0c524986c03a07",
"classreturn__getTrajSpeedsGroup.html",
"classreturn__get__last__velocity__command.html#aac62d6123aa4d6775623a3ed0c90f2d6",
"classreturn__set__pitch.html#ab49a8c2f01c38d8d4edcb18a18f6df3e",
"classxHandControlBoard__ParamsParser.html#a616e36f14b7c8e38954dfefc060474ce",
"classyarpActionsPlayer__IDL__print__frames__helper_1_1Reply.html#af9b076ac963143de8b3804e229c197ca",
"classyarpActionsPlayer__IDL__stop__helper.html#a751da235daae2b77de111ee9312ab7fe",
"classyarp_1_1dev_1_1AxisDataList.html#a02af20d3cac48465c2d05613cb346619",
"classyarp_1_1dev_1_1ControlBoardHelper.html#a3dc1cb39e814a493fcb5ead6b8f211c2",
"classyarp_1_1dev_1_1DeviceDriver.html#a318f6201cbf50ab0e3cef39e3d649906",
"classyarp_1_1dev_1_1ICartesianControl.html#a3e28664529fafbe051bce0270a2d510d",
"classyarp_1_1dev_1_1IFrameTransform.html#a67f3f14f7263b849d3adaf25834cfd4f",
"classyarp_1_1dev_1_1IJoypadControlMsgs__getAllAxes__helper.html#aeb108a8e3e10203b7cb48b142117ba0c",
"classyarp_1_1dev_1_1IJoypadControlMsgs__getButton__helper.html#a0708109f49ca1a0f991151d75d50e31c",
"classyarp_1_1dev_1_1IJoypadControlMsgs__getStickCount__helper_1_1Command.html#a430050bde9279ff74904a012d2d910fd",
"classyarp_1_1dev_1_1IJoypadControlMsgs__getTrackballCount__helper.html#a255daab410f98555ad412de5a1952f61",
"classyarp_1_1dev_1_1ILLMMsgs__ask__helper_1_1Command.html#aad3921d064e9a7709492bee2ce5e6e27",
"classyarp_1_1dev_1_1ILLMMsgs__refreshConversation__helper.html#ac0f31c46c1847da1370974016e71dc0f",
"classyarp_1_1dev_1_1IPidControlRaw.html#a25520d309d3ab8d15c8828c28bf98dfd",
"classyarp_1_1dev_1_1ISimulatedWorld.html#af7381a56bfedfff25a17199e0c101bd5",
"classyarp_1_1dev_1_1ImplementAmplifierControl.html#af3775776061ae6b9a5f6a97f0549a5ba",
"classyarp_1_1dev_1_1ImplementImpedanceControl.html#a0d6331b031d2aa3e47d844d8f608d7c9",
"classyarp_1_1dev_1_1ImplementPidControl.html#a1478bb74a3fba396d55c50da68868488",
"classyarp_1_1dev_1_1ImplementTorqueControl.html#ac90b3e760bc40c4ae2d612d7bf711222",
"classyarp_1_1dev_1_1KeyboardJoypad_1_1Impl.html#a5eaa2f488b6309ae5c51a390d65a4a14",
"classyarp_1_1dev_1_1MobileBaseVelocityData.html#a13c199f887125805d78b5214ed332f31",
"classyarp_1_1dev_1_1Nav2D_1_1Map2DPath.html#a5d572d52f36c85a19a17e01bc32db411",
"classyarp_1_1dev_1_1OdometryData6D.html#a3df1456bbaa2f64c0f9bc1a32a02fe67",
"classyarp_1_1dev_1_1PolyDriverList.html#ab8457547b3a93068145e59cd35c75e3a",
"classyarp_1_1dev_1_1StubImplInteractionModeRaw.html#a875aec722c91f1a05518420b70d866f0",
"classyarp_1_1dev_1_1impl_1_1Buffer.html#a655f4e7b9c319b9de0b3cab43b1e1854",
"classyarp_1_1dev_1_1return__getStickCount.html#a2a4811952180c1d2b4ba3f3e3fc66826",
"classyarp_1_1dev_1_1xHandControlBoard.html#a3bacf4fa83379469a37baa72bdd43077",
"classyarp_1_1dev_1_1xHandControlBoard.html#af9c64338473470a85854252f8d3f2334",
"classyarp_1_1manager_1_1Author.html#a3152b11d1be1c6669db583c932bb748c",
"classyarp_1_1manager_1_1Connection.html#a9ec9228d319ef93ac99aedf8e2712a1f",
"classyarp_1_1manager_1_1GPU.html",
"classyarp_1_1manager_1_1KnowledgeBase.html#a6b85338c8d5f684b1fa1f5dcc4eac65c",
"classyarp_1_1manager_1_1Manager.html#a6bd0fb6a854291224d1a387bddec302e",
"classyarp_1_1manager_1_1ModuleInterface.html#a2bd6a684885b6db59100e86e1b9b207c",
"classyarp_1_1manager_1_1Portmap.html#acd5105788dd06e1c3a053995e09628a4",
"classyarp_1_1manager_1_1XmlAppLoader.html#a5f29f938cd41c9d3d6b3f110bf70b449",
"classyarp_1_1math_1_1Quaternion.html#a7076d3dae14ba17237525372aa869dce",
"classyarp_1_1os_1_1AbstractCarrier.html#adfc96a98ef5c382c84937dc6cbf49b54",
"classyarp_1_1os_1_1Carrier.html#a11410113b4fdf7c224608af362979437",
"classyarp_1_1os_1_1ConnectionReader.html#ac8ce8b60a1b8d95f7d4fb119fa201eaf",
"classyarp_1_1os_1_1ElectionOf.html#a3d5bcce41039b57e71300ff5b4b013e5",
"classyarp_1_1os_1_1LogComponent.html#a9a123e0dd54657428a6cb646ec9534e2",
"classyarp_1_1os_1_1NameSpace.html#a294d9bc9e88367e9b47158245cfa309c",
"classyarp_1_1os_1_1NullConnectionReader.html#a68ad732ac0a2ae0a0ab433797b91fa21",
"classyarp_1_1os_1_1PeriodicThread_1_1Private.html#ae28580c0315b6eb82d6058c41ab940d6",
"classyarp_1_1os_1_1PortCoreMsgs__attachPortmonitorIn__helper.html#a741b84cd9b45d1801db988fd5d10e317",
"classyarp_1_1os_1_1PortCoreMsgs__detachPortmonitorIn__helper_1_1Command.html#aec888e1b3e4e594d0f05fb9972d55e73",
"classyarp_1_1os_1_1PortCoreMsgs__getConnectionInfoOut__helper.html#afe87525e44d0b5a209ca049312348711",
"classyarp_1_1os_1_1PortCoreMsgs__getConnectionQosIn__helper_1_1Reply.html#a36f0f468387e0fcba2413cd9163e8e11",
"classyarp_1_1os_1_1PortCoreMsgs__getPortmonitorParamsOut__helper_1_1Command.html#a8f3934cb0390606e230cd07b854a5d6e",
"classyarp_1_1os_1_1PortCoreMsgs__setConnectionParamsOut__helper.html#a104b431e78759714ba175355b7729df1",
"classyarp_1_1os_1_1PortCoreMsgs__setPortmonitorParamsIn__helper.html#ac6ebdcda30b72b4062cc29f00d785103",
"classyarp_1_1os_1_1PortMonitorObject.html#ae892ec6ca745b3ff7f23063e6595b592",
"classyarp_1_1os_1_1RFPlugin.html#ac322809dce3ba24a7388b04273d250db",
"classyarp_1_1os_1_1Semaphore.html#aab507bb6fb536160461f9f4631ccff98",
"classyarp_1_1os_1_1StampWithFrameData.html#ac87c5970ed9f02defeec8c07378e111d",
"classyarp_1_1os_1_1TerminatorMsgs__quit__helper_1_1Reply.html#acffd9e58a29635b46d286d335e48c0bb",
"classyarp_1_1os_1_1TypedReader.html#abca007fc366051cf48236b0fc6c13067",
"classyarp_1_1os_1_1YarpNameSpace.html#a03aeb958f9898ca8f58523ebd2f3735a",
"classyarp_1_1os_1_1idl_1_1WireReader.html#ab0bfd218514b3dbc5f3e6eab44cc2888",
"classyarp_1_1os_1_1impl_1_1BottleImpl.html#af87940e79042ead617c6df34bf18f86a",
"classyarp_1_1os_1_1impl_1_1DgramTwoWayStream.html#aca9b76f5c308f6f758979fb455d305c0",
"classyarp_1_1os_1_1impl_1_1LocalCarrierStream.html#aa7c8dbe3eab28af0abf0f2398762aa56",
"classyarp_1_1os_1_1impl_1_1NameServer.html#a4ceefc786b846fbfe0250509a5fe7118",
"classyarp_1_1os_1_1impl_1_1PortCoreAdapter.html#a38d4b446c99bb4b0755a021f94d95f35",
"classyarp_1_1os_1_1impl_1_1PortReaderBuffer.html#a1e8ebaed7066fc111ad16826e7dc8c6c",
"classyarp_1_1os_1_1impl_1_1SocketTwoWayStream.html#a702c7cbc23e71374f2cd8f419a1bbfc9",
"classyarp_1_1os_1_1impl_1_1StoreInt16.html#a8baa3c1b54591d8ecf479d168848f3e3",
"classyarp_1_1os_1_1impl_1_1StoreVocab32.html#a7e837c1d923d4097bc9ec96077a9d43c",
"classyarp_1_1os_1_1impl_1_1ThreadImpl.html#acd9f29af26655907d2a6b9149b298b10",
"classyarp_1_1os_1_1return__getConnectionParams.html#ade7b1e31b004f91cb3413cb9d9250f80",
"classyarp_1_1profiler_1_1graph_1_1Algorithm.html",
"classyarp_1_1robotinterface_1_1Device_1_1Private.html#ac470b8029589738cb8ab9ee8ea127a17",
"classyarp_1_1robotinterface_1_1experimental_1_1Robot.html#a8a68d2946d5aae5a61cab8e844ac7157",
"classyarp_1_1robottestingframework_1_1jointsPosMotion.html#a72e6e317fe1b16d89583928e36149f31",
"classyarp_1_1serversql_1_1impl_1_1SqliteTripleSource.html#a77a43d2b0cd4db11bc552d41b49fd8c0",
"classyarp_1_1sig_1_1ColorRGB.html",
"classyarp_1_1sig_1_1ImageOf.html#af7e3d0ae3023819981f9bad17ddf3daa",
"classyarp_1_1sig_1_1PointCloudBase.html#a6737ab356e8cdec69a7610ab42ad076d",
"classyarp_1_1sig_1_1Vec2DOfSizetData.html#ad454580f058aec591fd30fec6bc1fec0",
"classyarp_1_1sig_1_1audioBufferSizeData.html#a981d7e3317164bcc34827707c3cd4323",
"classyarpdataplayer__IDL__getSliderPercentage__helper_1_1Reply.html",
"classyarpdataplayer__IDL__stop__helper.html#a1a3aa961c4c2054d80ae4f891866568b",
"classyarpdataplayer__console__IDL__getFrame__helper_1_1Command.html#a18ce42a4e258a68e7d99e4791434c56f",
"classyarpdataplayer__console__IDL__play__helper_1_1Command.html#a6eb6e8366d5fd8413a22c354eb10fde5",
"classyarpdataplayer__console__IDL__setStrict__helper_1_1Command.html#af82cc827233768138619ae93e41d8939",
"classyarprobotinterfaceRpc__get__robot__helper_1_1Command.html#afacdab2b9149377d5b649f383792f30b",
"compiler_8h.html#a4b35836d54cb7ac2b341d0021c705f9d",
"depthimage__to__vectorTest_8cpp.html",
"dir_5cf4cefe205e4ffa1596ea399298e533.html",
"dir_c38d64d80a8371e0c947efdc612b0559.html",
"dr__mp3_8h.html#ab5effb97c8d8fda54bffe0e64684935d",
"dr__wav_8h.html#af3da8b9a4d5c3f87e5228dac5c5a5516ab23f5c9685b8af77f67d155a59cf4459",
"frameGrabberMsgs_2idl__generated__code_2IFrameGrabberControlMsgs__return__hasAuto_8cpp.html",
"getListReturnValue_8cpp.html",
"guis_2yarpframegrabbergui_2main_8cpp.html#a0ddf1224851353fc92bfbff6f499fa97",
"jointItemTree_8cpp_source.html",
"localbroker_8cpp_source.html",
"namespaceyarp_1_1conf.html#a87f36c177996f1192fb6f2c0d1a9cf10",
"namespaceyarp_1_1dev_1_1tests.html#a166f3f04cba5e3bfd29aa03785a0da1c",
"namespaceyarp_1_1os.html#a3f292886de039c40120f2c5b7ed7f6db",
"namespaceyarp_1_1sig_1_1file.html#a12cac6c4573623f7e9d5cb56797de399aa9ce1997ef854ab6d71d62e48a4d43ee",
"piddlg_8cpp.html#a64e3dcd3dc57ee70dfb259bbb3acf3a8",
"remoteControlBoardRemapper__t1__test_8cpp.html#af6f869b537b32c3ba5fb3003262565e9",
"return__getHorizontalResolution_8cpp.html",
"return__getRemoteVariablesList_8h.html",
"return__interact_8cpp.html",
"signalhandler_8h.html",
"structFakeOdometry2D__ParamsParser_1_1parser__version__type.html#a3501ac7c8beee07ab1553a331b44830c",
"structRemoteControlBoardRemapper__ParamsParser_1_1parser__version__type.html#a385828eb4739c5981e91bc59da35ab8c",
"structdrmp3dec__frame__info.html",
"structswig__const__info.html#a0e22becc2b5b8fb084626b84c9524627",
"structyarp_1_1dev_1_1Nav2D_1_1Map2DLocation.html#ace6fc0898620f1e02cfb10017c902aca",
"structyarp_1_1profiler_1_1NetworkProfilerBasic_1_1PortDetails.html#a882a637149188826a13e505065a426ab",
"structyarp_1_1sig_1_1DataXYZNormalRGBA.html#a0f7012931fe49b1ff167421e1be22f26",
"swigluarun_8h.html#ac619a84edecccb5e00c1b4a3180b8c3a",
"swigpythonrun_8h.html#af9ecbac56d4c5cd6104ae8f6bb82e9f7",
"v2_3_65.html#autotoc_md141",
"v3_0_0.html#autotoc_md377",
"v3_2_2.html#autotoc_md622",
"v3_5_1.html#autotoc_md971",
"xilinx-v4l2-controls_8h.html#a0a0c867a2880d99426d8c89c94a5aac3",
"yarp_4_1_0.html#autotoc_md1211",
"yarpcontextutils_8cpp.html#a30a0f833d3f9cf5a4111fb5958bec22c",
"zfpPortmonitor_8h_source.html"
];

var SYNCONMSG = 'click to disable panel synchronisation';
var SYNCOFFMSG = 'click to enable panel synchronisation';